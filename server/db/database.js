const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'gjparts.db');

// ================================================
// Wrapper that mimics better-sqlite3 API over sql.js
// ================================================
class PreparedStatement {
  constructor(wrapper, sql) {
    this._wrapper = wrapper;
    this._db = wrapper._db;
    this._sql = sql;
  }

  _convertParams(params) {
    if (
      params.length === 1 &&
      typeof params[0] === 'object' &&
      params[0] !== null &&
      !Array.isArray(params[0])
    ) {
      const obj = {};
      for (const [k, v] of Object.entries(params[0])) {
        obj['@' + k] = v === undefined ? null : v;
      }
      return obj;
    }
    return params.map(v => (v === undefined ? null : v));
  }

  get(...params) {
    const converted = this._convertParams(params);
    const stmt = this._db.prepare(this._sql);
    try {
      stmt.bind(converted);
      if (stmt.step()) {
        return stmt.getAsObject();
      }
      return undefined;
    } finally {
      stmt.free();
    }
  }

  all(...params) {
    const converted = this._convertParams(params);
    const results = [];
    const stmt = this._db.prepare(this._sql);
    try {
      stmt.bind(converted);
      while (stmt.step()) {
        results.push(stmt.getAsObject());
      }
      return results;
    } finally {
      stmt.free();
    }
  }

  run(...params) {
    const converted = this._convertParams(params);
    this._db.run(this._sql, converted);
    const changes = this._db.getRowsModified();
    const res = this._db.exec('SELECT last_insert_rowid()');
    const lastInsertRowid = res.length > 0 ? res[0].values[0][0] : 0;
    this._wrapper._save();
    return { changes, lastInsertRowid };
  }
}

class DatabaseWrapper {
  constructor(sqlDb) {
    this._db = sqlDb;
    this._inTransaction = false;
  }

  prepare(sql) {
    return new PreparedStatement(this, sql);
  }

  exec(sql) {
    this._db.exec(sql);
    this._save();
  }

  pragma(str) {
    try {
      this._db.run('PRAGMA ' + str);
    } catch (e) {
      // Some pragmas may not apply in sql.js — ignore silently
    }
  }

  transaction(fn) {
    const self = this;
    return function (...args) {
      self._db.run('BEGIN TRANSACTION');
      self._inTransaction = true;
      try {
        const result = fn(...args);
        self._db.run('COMMIT');
        self._inTransaction = false;
        self._save();
        return result;
      } catch (e) {
        self._db.run('ROLLBACK');
        self._inTransaction = false;
        throw e;
      }
    };
  }

  _save() {
    if (this._inTransaction) return;
    const data = this._db.export();
    fs.writeFileSync(DB_PATH, Buffer.from(data));
  }
}

// ================================================
// Initialization
// ================================================
let _db = null;

async function initDatabase() {
  const SQL = await initSqlJs();
  const isNew = !fs.existsSync(DB_PATH);

  let sqlDb;
  if (isNew) {
    console.log('📦 Base de datos no encontrada. Creando y poblando...');
    sqlDb = new SQL.Database();
  } else {
    const buffer = fs.readFileSync(DB_PATH);
    sqlDb = new SQL.Database(buffer);
  }

  _db = new DatabaseWrapper(sqlDb);
  _db.pragma('foreign_keys = ON');

  if (isNew) {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    _db.exec(schema);
    const seed = require(path.join(__dirname, 'seed'));
    seed(_db);
    console.log('✅ Base de datos creada con datos de ejemplo.');
  }

  return _db;
}

function getDb() {
  if (!_db) throw new Error('Database not initialized. Call initDatabase() first.');
  return _db;
}

module.exports = { initDatabase, getDb };
