module.exports = function seed(db) {
  // ========================================
  // PRODUCTS (50)
  // ========================================
  const products = [
    // --- Filters (8) ---
    { part_number: 'FL-820S', description: 'Oil Filter', category: 'Filters', brand: 'FVP', wholesale_price: 3.50, retail_price: 5.99, stock_quantity: 200, unit_of_sale: 'Caja de 12', weight_kg: 0.30, warehouse_location: 'A-01' },
    { part_number: 'FL-3614', description: 'Oil Filter', category: 'Filters', brand: 'FVP', wholesale_price: 3.80, retail_price: 6.49, stock_quantity: 180, unit_of_sale: 'Caja de 12', weight_kg: 0.32, warehouse_location: 'A-01' },
    { part_number: 'AF-2518', description: 'Air Filter', category: 'Filters', brand: 'FVP', wholesale_price: 4.20, retail_price: 7.99, stock_quantity: 150, unit_of_sale: 'Unidad', weight_kg: 0.25, warehouse_location: 'A-02' },
    { part_number: 'AF-3301', description: 'Air Filter', category: 'Filters', brand: 'FVP', wholesale_price: 4.50, retail_price: 8.49, stock_quantity: 130, unit_of_sale: 'Unidad', weight_kg: 0.28, warehouse_location: 'A-02' },
    { part_number: 'CF-1098', description: 'Cabin Filter', category: 'Filters', brand: 'FVP', wholesale_price: 5.80, retail_price: 9.99, stock_quantity: 80, unit_of_sale: 'Unidad', weight_kg: 0.20, warehouse_location: 'A-03' },
    { part_number: 'CF-2240', description: 'Cabin Filter', category: 'Filters', brand: 'FVP', wholesale_price: 5.50, retail_price: 9.49, stock_quantity: 95, unit_of_sale: 'Unidad', weight_kg: 0.18, warehouse_location: 'A-03' },
    { part_number: 'FF-3312', description: 'Fuel Filter', category: 'Filters', brand: 'FVP', wholesale_price: 6.50, retail_price: 11.99, stock_quantity: 60, unit_of_sale: 'Unidad', weight_kg: 0.35, warehouse_location: 'A-04' },
    { part_number: 'FF-4401', description: 'Fuel Filter', category: 'Filters', brand: 'FVP', wholesale_price: 7.20, retail_price: 12.99, stock_quantity: 55, unit_of_sale: 'Unidad', weight_kg: 0.38, warehouse_location: 'A-04' },

    // --- Brake System (7) ---
    { part_number: 'BK-7741', description: 'Brake Pad Set Front', category: 'Brake System', brand: 'FVP', wholesale_price: 12.00, retail_price: 22.99, stock_quantity: 100, unit_of_sale: 'Juego', weight_kg: 1.20, warehouse_location: 'B-01' },
    { part_number: 'BK-7742', description: 'Brake Pad Set Front', category: 'Brake System', brand: 'FVP', wholesale_price: 11.50, retail_price: 21.99, stock_quantity: 90, unit_of_sale: 'Juego', weight_kg: 1.15, warehouse_location: 'B-01' },
    { part_number: 'BK-9923', description: 'Brake Disc Front', category: 'Brake System', brand: 'FVP', wholesale_price: 18.50, retail_price: 34.99, stock_quantity: 40, unit_of_sale: 'Par', weight_kg: 4.50, warehouse_location: 'B-02' },
    { part_number: 'BK-9950', description: 'Brake Disc Front', category: 'Brake System', brand: 'FVP', wholesale_price: 17.80, retail_price: 33.99, stock_quantity: 35, unit_of_sale: 'Par', weight_kg: 4.30, warehouse_location: 'B-02' },
    { part_number: 'BK-5567', description: 'Brake Shoe Set Rear', category: 'Brake System', brand: 'FVP', wholesale_price: 9.80, retail_price: 18.99, stock_quantity: 75, unit_of_sale: 'Juego', weight_kg: 1.00, warehouse_location: 'B-03' },
    { part_number: 'BK-5580', description: 'Brake Shoe Set Rear', category: 'Brake System', brand: 'FVP', wholesale_price: 9.50, retail_price: 17.99, stock_quantity: 80, unit_of_sale: 'Juego', weight_kg: 0.95, warehouse_location: 'B-03' },
    { part_number: 'BK-1100', description: 'Brake Master Cylinder', category: 'Brake System', brand: 'FVP', wholesale_price: 35.00, retail_price: 64.99, stock_quantity: 15, unit_of_sale: 'Unidad', weight_kg: 2.20, warehouse_location: 'B-04' },

    // --- Suspension & Steering (6) ---
    { part_number: 'SA-4421', description: 'Shock Absorber Front', category: 'Suspension & Steering', brand: 'Monroe', wholesale_price: 22.00, retail_price: 42.99, stock_quantity: 30, unit_of_sale: 'Unidad', weight_kg: 2.80, warehouse_location: 'C-01' },
    { part_number: 'SA-4455', description: 'Shock Absorber Rear', category: 'Suspension & Steering', brand: 'Monroe', wholesale_price: 19.50, retail_price: 37.99, stock_quantity: 45, unit_of_sale: 'Unidad', weight_kg: 2.50, warehouse_location: 'C-01' },
    { part_number: 'CA-8834', description: 'Control Arm Lower', category: 'Suspension & Steering', brand: 'Moog', wholesale_price: 28.00, retail_price: 52.99, stock_quantity: 20, unit_of_sale: 'Unidad', weight_kg: 3.20, warehouse_location: 'C-02' },
    { part_number: 'TRE-556', description: 'Tie Rod End Outer', category: 'Suspension & Steering', brand: 'Moog', wholesale_price: 8.50, retail_price: 16.99, stock_quantity: 90, unit_of_sale: 'Unidad', weight_kg: 0.45, warehouse_location: 'C-03' },
    { part_number: 'TRE-557', description: 'Tie Rod End Inner', category: 'Suspension & Steering', brand: 'Moog', wholesale_price: 9.20, retail_price: 17.99, stock_quantity: 70, unit_of_sale: 'Unidad', weight_kg: 0.50, warehouse_location: 'C-03' },
    { part_number: 'BJ-3301', description: 'Ball Joint Lower', category: 'Suspension & Steering', brand: 'Moog', wholesale_price: 14.50, retail_price: 27.99, stock_quantity: 40, unit_of_sale: 'Unidad', weight_kg: 0.80, warehouse_location: 'C-04' },

    // --- BANDO Belts (5) ---
    { part_number: 'BND-6PK2120', description: 'Serpentine Belt', category: 'BANDO Belts', brand: 'Bando', wholesale_price: 11.00, retail_price: 21.99, stock_quantity: 65, unit_of_sale: 'Unidad', weight_kg: 0.35, warehouse_location: 'D-01' },
    { part_number: 'BND-6PK1880', description: 'Serpentine Belt', category: 'BANDO Belts', brand: 'Bando', wholesale_price: 10.50, retail_price: 20.99, stock_quantity: 70, unit_of_sale: 'Unidad', weight_kg: 0.32, warehouse_location: 'D-01' },
    { part_number: 'BND-4PK890', description: 'A/C Belt', category: 'BANDO Belts', brand: 'Bando', wholesale_price: 7.50, retail_price: 14.99, stock_quantity: 45, unit_of_sale: 'Unidad', weight_kg: 0.18, warehouse_location: 'D-02' },
    { part_number: 'BND-5PK1140', description: 'Alternator Belt', category: 'BANDO Belts', brand: 'Bando', wholesale_price: 8.20, retail_price: 15.99, stock_quantity: 55, unit_of_sale: 'Unidad', weight_kg: 0.22, warehouse_location: 'D-02' },
    { part_number: 'BND-TB312', description: 'Timing Belt', category: 'BANDO Belts', brand: 'Bando', wholesale_price: 18.00, retail_price: 34.99, stock_quantity: 30, unit_of_sale: 'Unidad', weight_kg: 0.40, warehouse_location: 'D-03' },

    // --- Engine Parts (6) ---
    { part_number: 'WP-1670', description: 'Water Pump', category: 'Engine Parts', brand: 'NPW', wholesale_price: 15.00, retail_price: 28.99, stock_quantity: 35, unit_of_sale: 'Unidad', weight_kg: 1.50, warehouse_location: 'E-01' },
    { part_number: 'WP-1685', description: 'Water Pump', category: 'Engine Parts', brand: 'NPW', wholesale_price: 16.50, retail_price: 31.99, stock_quantity: 28, unit_of_sale: 'Unidad', weight_kg: 1.60, warehouse_location: 'E-01' },
    { part_number: 'TH-4490', description: 'Thermostat', category: 'Engine Parts', brand: 'Aisin', wholesale_price: 4.80, retail_price: 9.99, stock_quantity: 120, unit_of_sale: 'Unidad', weight_kg: 0.15, warehouse_location: 'E-02' },
    { part_number: 'PR-2233', description: 'Piston Ring Set', category: 'Engine Parts', brand: 'NPW', wholesale_price: 32.00, retail_price: 59.99, stock_quantity: 25, unit_of_sale: 'Juego', weight_kg: 0.60, warehouse_location: 'E-03' },
    { part_number: 'GK-5590', description: 'Head Gasket Set', category: 'Engine Parts', brand: 'Aisin', wholesale_price: 45.00, retail_price: 84.99, stock_quantity: 12, unit_of_sale: 'Kit', weight_kg: 0.80, warehouse_location: 'E-04' },
    { part_number: 'VCS-120', description: 'Valve Cover Gasket Set', category: 'Engine Parts', brand: 'Aisin', wholesale_price: 12.50, retail_price: 23.99, stock_quantity: 40, unit_of_sale: 'Juego', weight_kg: 0.25, warehouse_location: 'E-04' },

    // --- Electrical Parts (5) ---
    { part_number: 'STR-7782', description: 'Starter Motor', category: 'Electrical Parts', brand: 'Denso', wholesale_price: 65.00, retail_price: 119.99, stock_quantity: 15, unit_of_sale: 'Unidad', weight_kg: 4.00, warehouse_location: 'F-01' },
    { part_number: 'STR-7800', description: 'Starter Motor', category: 'Electrical Parts', brand: 'Denso', wholesale_price: 58.00, retail_price: 109.99, stock_quantity: 18, unit_of_sale: 'Unidad', weight_kg: 3.80, warehouse_location: 'F-01' },
    { part_number: 'ALT-3390', description: 'Alternator', category: 'Electrical Parts', brand: 'Denso', wholesale_price: 72.00, retail_price: 134.99, stock_quantity: 12, unit_of_sale: 'Unidad', weight_kg: 5.00, warehouse_location: 'F-02' },
    { part_number: 'ALT-3412', description: 'Alternator', category: 'Electrical Parts', brand: 'Denso', wholesale_price: 68.00, retail_price: 129.99, stock_quantity: 14, unit_of_sale: 'Unidad', weight_kg: 4.80, warehouse_location: 'F-02' },
    { part_number: 'IGC-880', description: 'Ignition Coil', category: 'Electrical Parts', brand: 'Denso', wholesale_price: 18.00, retail_price: 34.99, stock_quantity: 60, unit_of_sale: 'Unidad', weight_kg: 0.40, warehouse_location: 'F-03' },

    // --- Radiators (5) ---
    { part_number: 'RAD-2045', description: 'Radiator', category: 'Radiators', brand: 'TYC', wholesale_price: 45.00, retail_price: 84.99, stock_quantity: 18, unit_of_sale: 'Unidad', weight_kg: 5.00, warehouse_location: 'G-01' },
    { part_number: 'RAD-2050', description: 'Radiator', category: 'Radiators', brand: 'TYC', wholesale_price: 48.00, retail_price: 89.99, stock_quantity: 15, unit_of_sale: 'Unidad', weight_kg: 5.20, warehouse_location: 'G-01' },
    { part_number: 'RAD-3378', description: 'Radiator Heavy Duty', category: 'Radiators', brand: 'TYC', wholesale_price: 85.00, retail_price: 159.99, stock_quantity: 8, unit_of_sale: 'Unidad', weight_kg: 7.50, warehouse_location: 'G-02' },
    { part_number: 'RC-001', description: 'Radiator Cap 0.9 Bar', category: 'Radiators', brand: 'TYC', wholesale_price: 2.50, retail_price: 4.99, stock_quantity: 300, unit_of_sale: 'Unidad', weight_kg: 0.08, warehouse_location: 'G-03' },
    { part_number: 'RC-002', description: 'Radiator Cap 1.1 Bar', category: 'Radiators', brand: 'TYC', wholesale_price: 2.80, retail_price: 5.49, stock_quantity: 250, unit_of_sale: 'Unidad', weight_kg: 0.08, warehouse_location: 'G-03' },

    // --- Clutch Systems (4) ---
    { part_number: 'CLK-5501', description: 'Clutch Kit Complete', category: 'Clutch Systems', brand: 'Aisin', wholesale_price: 55.00, retail_price: 104.99, stock_quantity: 20, unit_of_sale: 'Kit', weight_kg: 6.00, warehouse_location: 'H-01' },
    { part_number: 'CLK-5520', description: 'Clutch Kit Complete', category: 'Clutch Systems', brand: 'Aisin', wholesale_price: 52.00, retail_price: 98.99, stock_quantity: 22, unit_of_sale: 'Kit', weight_kg: 5.50, warehouse_location: 'H-01' },
    { part_number: 'CLK-5545', description: 'Clutch Kit Complete', category: 'Clutch Systems', brand: 'Aisin', wholesale_price: 50.00, retail_price: 94.99, stock_quantity: 18, unit_of_sale: 'Kit', weight_kg: 5.80, warehouse_location: 'H-02' },
    { part_number: 'CRB-220', description: 'Clutch Release Bearing', category: 'Clutch Systems', brand: 'Aisin', wholesale_price: 12.00, retail_price: 22.99, stock_quantity: 45, unit_of_sale: 'Unidad', weight_kg: 0.30, warehouse_location: 'H-03' },

    // --- Pumps (4) ---
    { part_number: 'OP-8810', description: 'Oil Pump', category: 'Pumps', brand: 'Aisin', wholesale_price: 38.00, retail_price: 72.99, stock_quantity: 10, unit_of_sale: 'Unidad', weight_kg: 2.00, warehouse_location: 'I-01' },
    { part_number: 'FP-2267', description: 'Fuel Pump Assembly', category: 'Pumps', brand: 'Delphi', wholesale_price: 42.00, retail_price: 79.99, stock_quantity: 14, unit_of_sale: 'Unidad', weight_kg: 1.20, warehouse_location: 'I-02' },
    { part_number: 'FP-2280', description: 'Fuel Pump Assembly', category: 'Pumps', brand: 'Delphi', wholesale_price: 39.00, retail_price: 74.99, stock_quantity: 16, unit_of_sale: 'Unidad', weight_kg: 1.15, warehouse_location: 'I-02' },
    { part_number: 'PP-4401', description: 'Power Steering Pump', category: 'Pumps', brand: 'Delphi', wholesale_price: 55.00, retail_price: 104.99, stock_quantity: 8, unit_of_sale: 'Unidad', weight_kg: 3.50, warehouse_location: 'I-03' },
  ];

  const insertProduct = db.prepare(`
    INSERT INTO products (part_number, description, category, brand, wholesale_price, retail_price, stock_quantity, unit_of_sale, weight_kg, warehouse_location)
    VALUES (@part_number, @description, @category, @brand, @wholesale_price, @retail_price, @stock_quantity, @unit_of_sale, @weight_kg, @warehouse_location)
  `);

  const insertManyProducts = db.transaction((items) => {
    for (const item of items) {
      insertProduct.run(item);
    }
  });

  insertManyProducts(products);

  // ========================================
  // APPLICATIONS
  // ========================================
  const applications = [
    // FL-820S Oil Filter
    { product_id: 1, vehicle_make: 'Toyota', vehicle_model: 'Corolla', year_from: 2009, year_to: 2019, engine: '1.8L' },
    { product_id: 1, vehicle_make: 'Toyota', vehicle_model: 'Matrix', year_from: 2009, year_to: 2014, engine: '1.8L' },
    { product_id: 1, vehicle_make: 'Pontiac', vehicle_model: 'Vibe', year_from: 2009, year_to: 2010, engine: '1.8L' },
    // FL-3614 Oil Filter
    { product_id: 2, vehicle_make: 'Honda', vehicle_model: 'Civic', year_from: 2006, year_to: 2011, engine: '1.8L' },
    { product_id: 2, vehicle_make: 'Honda', vehicle_model: 'Fit', year_from: 2007, year_to: 2013, engine: '1.5L' },
    // AF-2518 Air Filter
    { product_id: 3, vehicle_make: 'Honda', vehicle_model: 'Civic', year_from: 2012, year_to: 2015, engine: '1.8L' },
    { product_id: 3, vehicle_make: 'Honda', vehicle_model: 'CR-V', year_from: 2010, year_to: 2014, engine: '2.4L' },
    // AF-3301 Air Filter
    { product_id: 4, vehicle_make: 'Toyota', vehicle_model: 'Camry', year_from: 2012, year_to: 2017, engine: '2.5L' },
    { product_id: 4, vehicle_make: 'Toyota', vehicle_model: 'RAV4', year_from: 2013, year_to: 2018, engine: '2.5L' },
    // CF-1098 Cabin Filter
    { product_id: 5, vehicle_make: 'Hyundai', vehicle_model: 'Tucson', year_from: 2016, year_to: 2020, engine: null },
    { product_id: 5, vehicle_make: 'Kia', vehicle_model: 'Sportage', year_from: 2017, year_to: 2020, engine: null },
    // CF-2240 Cabin Filter
    { product_id: 6, vehicle_make: 'Kia', vehicle_model: 'Sportage', year_from: 2011, year_to: 2016, engine: null },
    { product_id: 6, vehicle_make: 'Hyundai', vehicle_model: 'Tucson', year_from: 2010, year_to: 2015, engine: null },
    // FF-3312 Fuel Filter
    { product_id: 7, vehicle_make: 'Toyota', vehicle_model: 'Hilux', year_from: 2005, year_to: 2015, engine: '2.7L' },
    // FF-4401 Fuel Filter
    { product_id: 8, vehicle_make: 'Nissan', vehicle_model: 'Frontier', year_from: 2005, year_to: 2019, engine: '2.5L' },
    { product_id: 8, vehicle_make: 'Nissan', vehicle_model: 'Navara', year_from: 2005, year_to: 2015, engine: '2.5L' },

    // BK-7741 Brake Pad Set Front
    { product_id: 9, vehicle_make: 'Toyota', vehicle_model: 'Camry', year_from: 2012, year_to: 2017, engine: null },
    { product_id: 9, vehicle_make: 'Toyota', vehicle_model: 'Avalon', year_from: 2013, year_to: 2018, engine: null },
    // BK-7742 Brake Pad Set Front
    { product_id: 10, vehicle_make: 'Honda', vehicle_model: 'Civic', year_from: 2012, year_to: 2015, engine: null },
    // BK-9923 Brake Disc Front
    { product_id: 11, vehicle_make: 'Nissan', vehicle_model: 'Sentra', year_from: 2013, year_to: 2019, engine: null },
    // BK-9950 Brake Disc Front
    { product_id: 12, vehicle_make: 'Hyundai', vehicle_model: 'Elantra', year_from: 2011, year_to: 2016, engine: null },
    // BK-5567 Brake Shoe Set Rear
    { product_id: 13, vehicle_make: 'Kia', vehicle_model: 'Rio', year_from: 2012, year_to: 2017, engine: null },
    // BK-5580 Brake Shoe Set Rear
    { product_id: 14, vehicle_make: 'Toyota', vehicle_model: 'Yaris', year_from: 2007, year_to: 2013, engine: null },
    // BK-1100 Brake Master Cylinder
    { product_id: 15, vehicle_make: 'Chevrolet', vehicle_model: 'Cruze', year_from: 2011, year_to: 2016, engine: null },

    // SA-4421 Shock Absorber Front
    { product_id: 16, vehicle_make: 'Chevrolet', vehicle_model: 'Spark', year_from: 2013, year_to: 2017, engine: null },
    // SA-4455 Shock Absorber Rear
    { product_id: 17, vehicle_make: 'Toyota', vehicle_model: 'Corolla', year_from: 2009, year_to: 2013, engine: null },
    // CA-8834 Control Arm Lower
    { product_id: 18, vehicle_make: 'Honda', vehicle_model: 'CR-V', year_from: 2012, year_to: 2016, engine: null },
    // TRE-556 Tie Rod End Outer
    { product_id: 19, vehicle_make: 'Toyota', vehicle_model: 'RAV4', year_from: 2013, year_to: 2018, engine: null },
    // TRE-557 Tie Rod End Inner
    { product_id: 20, vehicle_make: 'Nissan', vehicle_model: 'Altima', year_from: 2013, year_to: 2018, engine: null },
    // BJ-3301 Ball Joint Lower
    { product_id: 21, vehicle_make: 'Ford', vehicle_model: 'Explorer', year_from: 2011, year_to: 2019, engine: null },

    // BND-6PK2120 Serpentine Belt
    { product_id: 22, vehicle_make: 'Nissan', vehicle_model: 'Altima', year_from: 2013, year_to: 2018, engine: '2.5L' },
    // BND-6PK1880 Serpentine Belt
    { product_id: 23, vehicle_make: 'Toyota', vehicle_model: 'Camry', year_from: 2012, year_to: 2017, engine: '2.5L' },
    // BND-4PK890 A/C Belt
    { product_id: 24, vehicle_make: 'Mitsubishi', vehicle_model: 'Lancer', year_from: 2008, year_to: 2015, engine: null },
    // BND-5PK1140 Alternator Belt
    { product_id: 25, vehicle_make: 'Honda', vehicle_model: 'Accord', year_from: 2008, year_to: 2012, engine: '2.4L' },
    // BND-TB312 Timing Belt
    { product_id: 26, vehicle_make: 'Hyundai', vehicle_model: 'Sonata', year_from: 2011, year_to: 2014, engine: '2.4L' },
    { product_id: 26, vehicle_make: 'Kia', vehicle_model: 'Optima', year_from: 2011, year_to: 2015, engine: '2.4L' },

    // WP-1670 Water Pump
    { product_id: 27, vehicle_make: 'Toyota', vehicle_model: 'Yaris', year_from: 2007, year_to: 2013, engine: '1.5L' },
    // WP-1685 Water Pump
    { product_id: 28, vehicle_make: 'Honda', vehicle_model: 'Civic', year_from: 2006, year_to: 2011, engine: '1.8L' },
    // TH-4490 Thermostat
    { product_id: 29, vehicle_make: 'Honda', vehicle_model: 'Accord', year_from: 2008, year_to: 2012, engine: '2.4L' },
    { product_id: 29, vehicle_make: 'Honda', vehicle_model: 'CR-V', year_from: 2007, year_to: 2011, engine: '2.4L' },
    // PR-2233 Piston Ring Set
    { product_id: 30, vehicle_make: 'Hyundai', vehicle_model: 'Accent', year_from: 2012, year_to: 2017, engine: '1.6L' },
    // GK-5590 Head Gasket Set
    { product_id: 31, vehicle_make: 'Toyota', vehicle_model: 'Corolla', year_from: 2009, year_to: 2013, engine: '1.8L' },
    // VCS-120 Valve Cover Gasket Set
    { product_id: 32, vehicle_make: 'Nissan', vehicle_model: 'Sentra', year_from: 2007, year_to: 2012, engine: '2.0L' },

    // STR-7782 Starter Motor
    { product_id: 33, vehicle_make: 'Ford', vehicle_model: 'Explorer', year_from: 2011, year_to: 2015, engine: '3.5L' },
    // STR-7800 Starter Motor
    { product_id: 34, vehicle_make: 'Toyota', vehicle_model: 'Camry', year_from: 2012, year_to: 2017, engine: '2.5L' },
    // ALT-3390 Alternator
    { product_id: 35, vehicle_make: 'Chevrolet', vehicle_model: 'Cruze', year_from: 2011, year_to: 2016, engine: '1.8L' },
    // ALT-3412 Alternator
    { product_id: 36, vehicle_make: 'Honda', vehicle_model: 'Accord', year_from: 2008, year_to: 2012, engine: '2.4L' },
    // IGC-880 Ignition Coil
    { product_id: 37, vehicle_make: 'Hyundai', vehicle_model: 'Elantra', year_from: 2011, year_to: 2016, engine: '1.8L' },
    { product_id: 37, vehicle_make: 'Kia', vehicle_model: 'Forte', year_from: 2010, year_to: 2016, engine: '1.8L' },

    // RAD-2045 Radiator
    { product_id: 38, vehicle_make: 'Toyota', vehicle_model: 'Corolla', year_from: 2009, year_to: 2013, engine: null },
    // RAD-2050 Radiator
    { product_id: 39, vehicle_make: 'Honda', vehicle_model: 'Civic', year_from: 2012, year_to: 2015, engine: null },
    // RAD-3378 Radiator Heavy Duty
    { product_id: 40, vehicle_make: 'Ford', vehicle_model: 'F-150', year_from: 2009, year_to: 2014, engine: null },

    // CLK-5501 Clutch Kit Complete
    { product_id: 43, vehicle_make: 'Nissan', vehicle_model: 'Versa', year_from: 2012, year_to: 2019, engine: '1.6L' },
    // CLK-5520 Clutch Kit Complete
    { product_id: 44, vehicle_make: 'Toyota', vehicle_model: 'Yaris', year_from: 2007, year_to: 2013, engine: '1.5L' },
    // CLK-5545 Clutch Kit Complete
    { product_id: 45, vehicle_make: 'Hyundai', vehicle_model: 'Accent', year_from: 2012, year_to: 2017, engine: '1.6L' },
    // CRB-220 Clutch Release Bearing
    { product_id: 46, vehicle_make: 'Kia', vehicle_model: 'Rio', year_from: 2012, year_to: 2017, engine: '1.6L' },

    // OP-8810 Oil Pump
    { product_id: 47, vehicle_make: 'Mazda', vehicle_model: '3', year_from: 2010, year_to: 2013, engine: '2.0L' },
    // FP-2267 Fuel Pump Assembly
    { product_id: 48, vehicle_make: 'Kia', vehicle_model: 'Sportage', year_from: 2011, year_to: 2016, engine: null },
    // FP-2280 Fuel Pump Assembly
    { product_id: 49, vehicle_make: 'Toyota', vehicle_model: 'Corolla', year_from: 2009, year_to: 2013, engine: '1.8L' },
    // PP-4401 Power Steering Pump
    { product_id: 50, vehicle_make: 'Honda', vehicle_model: 'CR-V', year_from: 2007, year_to: 2011, engine: '2.4L' },
  ];

  const insertApp = db.prepare(`
    INSERT INTO applications (product_id, vehicle_make, vehicle_model, year_from, year_to, engine)
    VALUES (@product_id, @vehicle_make, @vehicle_model, @year_from, @year_to, @engine)
  `);

  const insertManyApps = db.transaction((items) => {
    for (const item of items) {
      insertApp.run(item);
    }
  });

  insertManyApps(applications);

  // ========================================
  // CLIENTS (10)
  // ========================================
  const clients = [
    { company_name: 'AutoRepuestos del Caribe S.A.', contact_name: 'Carlos Méndez', client_type: 'Distribuidor', email: 'carlos@autorepuestoscaribe.com', phone: '+1-809-555-0101', whatsapp: '+1-809-555-0101', country: 'República Dominicana', city: 'Santo Domingo', price_level: 'VIP' },
    { company_name: 'Import Parts CR', contact_name: 'María Solano', client_type: 'Distribuidor', email: 'ventas@importpartscr.com', phone: '+506-2222-3333', whatsapp: '+506-8888-1234', country: 'Costa Rica', city: 'San José', price_level: 'Premium' },
    { company_name: 'Repuestos Express GT', contact_name: 'Jorge Hernández', client_type: 'Dealer', email: 'jorge@repuestosgt.com', phone: '+502-2334-5566', whatsapp: '+502-5512-3456', country: 'Guatemala', city: 'Guatemala City', price_level: 'Standard' },
    { company_name: 'AutoPartes del Sur', contact_name: 'Andrés Patiño', client_type: 'Distribuidor', email: 'andres@autopartesdelsur.co', phone: '+57-1-555-6789', whatsapp: '+57-310-555-6789', country: 'Colombia', city: 'Bogotá', price_level: 'VIP' },
    { company_name: 'Caribbean Auto Supply', contact_name: 'David Brown', client_type: 'Dealer', email: 'david@caribbeanauto.jm', phone: '+1-876-555-0202', whatsapp: '+1-876-555-0202', country: 'Jamaica', city: 'Kingston', price_level: 'Standard' },
    { company_name: 'Frenos y Más', contact_name: 'Roberto Castillo', client_type: 'Tienda', email: 'info@frenosymas.pa', phone: '+507-264-5500', whatsapp: '+507-6234-5678', country: 'Panamá', city: 'Panamá City', price_level: 'Standard' },
    { company_name: 'Motorepuestos HN', contact_name: 'Luis Aguilar', client_type: 'Distribuidor', email: 'luis@motorepuestos.hn', phone: '+504-2235-6677', whatsapp: '+504-9912-3456', country: 'Honduras', city: 'Tegucigalpa', price_level: 'Premium' },
    { company_name: 'Partes Tica', contact_name: 'Ana Vargas', client_type: 'Tienda', email: 'ana@partestica.cr', phone: '+506-2441-5566', whatsapp: '+506-7012-3456', country: 'Costa Rica', city: 'Alajuela', price_level: 'Standard' },
    { company_name: 'Mega Auto Parts', contact_name: 'Fernando Reyes', client_type: 'Distribuidor', email: 'fernando@megaautoparts.ec', phone: '+593-2-555-1234', whatsapp: '+593-99-555-1234', country: 'Ecuador', city: 'Quito', price_level: 'Premium' },
    { company_name: 'Repuestos Trinidad', contact_name: 'Michael Singh', client_type: 'Dealer', email: 'michael@repuestos-tt.com', phone: '+1-868-555-0303', whatsapp: '+1-868-555-0303', country: 'Trinidad & Tobago', city: 'Port of Spain', price_level: 'Standard' },
  ];

  const insertClient = db.prepare(`
    INSERT INTO clients (company_name, contact_name, client_type, email, phone, whatsapp, country, city, price_level)
    VALUES (@company_name, @contact_name, @client_type, @email, @phone, @whatsapp, @country, @city, @price_level)
  `);

  const insertManyClients = db.transaction((items) => {
    for (const item of items) {
      insertClient.run(item);
    }
  });

  insertManyClients(clients);

  // ========================================
  // SUPPLIERS (5)
  // ========================================
  const suppliers = [
    { company_name: 'FVP Parts International', contact_name: 'James Wilson', email: 'sales@fvpparts.com', country: 'USA', specialty: 'Filters, Brake System' },
    { company_name: 'Bando USA', contact_name: 'Ken Takahashi', email: 'orders@bandousa.com', country: 'USA', specialty: 'BANDO Belts' },
    { company_name: 'NPW Trading Co.', contact_name: 'Yuki Tanaka', email: 'export@npw.co.jp', country: 'Japan', specialty: 'Water Pumps, Engine Parts' },
    { company_name: 'TYC Brother Industrial', contact_name: 'Wei Chen', email: 'sales@tyc.com.tw', country: 'Taiwan', specialty: 'Radiators, Electrical Parts' },
    { company_name: 'Mando Corporation', contact_name: 'Min-Jun Park', email: 'export@mando.com', country: 'South Korea', specialty: 'Suspension & Steering, Brake System' },
  ];

  const insertSupplier = db.prepare(`
    INSERT INTO suppliers (company_name, contact_name, email, country, specialty)
    VALUES (@company_name, @contact_name, @email, @country, @specialty)
  `);

  const insertManySuppliers = db.transaction((items) => {
    for (const item of items) {
      insertSupplier.run(item);
    }
  });

  insertManySuppliers(suppliers);

  // ========================================
  // QUOTES (12) with items
  // ========================================
  const quotes = [
    { quote_number: 'GJ-2025-0001', client_id: 1, status: 'Entregada', notes: 'Pedido regular mensual', valid_until: '2025-02-15', created_at: '2025-01-05 09:00:00' },
    { quote_number: 'GJ-2025-0002', client_id: 4, status: 'Despachada', notes: 'Envío vía marítimo', valid_until: '2025-02-20', created_at: '2025-01-08 14:30:00' },
    { quote_number: 'GJ-2025-0003', client_id: 2, status: 'Confirmada', notes: null, valid_until: '2025-02-25', created_at: '2025-01-12 10:15:00' },
    { quote_number: 'GJ-2025-0004', client_id: 7, status: 'Confirmada', notes: 'Cliente solicita embalaje especial', valid_until: '2025-02-28', created_at: '2025-01-15 11:00:00' },
    { quote_number: 'GJ-2025-0005', client_id: 1, status: 'En preparación', notes: 'Prioridad alta', valid_until: '2025-03-01', created_at: '2025-01-18 08:45:00' },
    { quote_number: 'GJ-2025-0006', client_id: 9, status: 'En preparación', notes: null, valid_until: '2025-03-05', created_at: '2025-01-20 16:20:00' },
    { quote_number: 'GJ-2025-0007', client_id: 3, status: 'Enviada', notes: 'Esperando confirmación del cliente', valid_until: '2025-03-10', created_at: '2025-01-25 09:30:00' },
    { quote_number: 'GJ-2025-0008', client_id: 5, status: 'Enviada', notes: null, valid_until: '2025-03-15', created_at: '2025-01-28 13:00:00' },
    { quote_number: 'GJ-2025-0009', client_id: 6, status: 'Borrador', notes: 'Pendiente revisar precios', valid_until: '2025-03-20', created_at: '2025-02-01 10:00:00' },
    { quote_number: 'GJ-2025-0010', client_id: 8, status: 'Borrador', notes: null, valid_until: '2025-03-25', created_at: '2025-02-03 14:45:00' },
    { quote_number: 'GJ-2025-0011', client_id: 10, status: 'Borrador', notes: 'Cliente nuevo - primer pedido', valid_until: '2025-03-30', created_at: '2025-02-05 11:30:00' },
    { quote_number: 'GJ-2025-0012', client_id: 4, status: 'Cancelada', notes: 'Cancelada por cambio de requerimiento', valid_until: '2025-02-10', created_at: '2025-01-10 09:00:00' },
  ];

  const insertQuote = db.prepare(`
    INSERT INTO quotes (quote_number, client_id, status, subtotal, discount_percent, discount_amount, total, total_weight_kg, total_items, notes, valid_until, created_at)
    VALUES (@quote_number, @client_id, @status, @subtotal, @discount_percent, @discount_amount, @total, @total_weight_kg, @total_items, @notes, @valid_until, @created_at)
  `);

  const insertQuoteItem = db.prepare(`
    INSERT INTO quote_items (quote_id, product_id, quantity, unit_price, discount_percent, line_total, weight_subtotal)
    VALUES (@quote_id, @product_id, @quantity, @unit_price, @discount_percent, @line_total, @weight_subtotal)
  `);

  // Quote items definition: [product_id, quantity, unit_price, discount_percent, weight_per_unit]
  const quoteItemsData = {
    1: [ // GJ-2025-0001 - AutoRepuestos del Caribe
      [1, 96, 3.50, 5, 0.30],   // FL-820S x96
      [9, 50, 12.00, 0, 1.20],  // BK-7741 x50
      [22, 24, 11.00, 0, 0.35], // BND-6PK2120 x24
      [38, 10, 45.00, 5, 5.00], // RAD-2045 x10
      [29, 100, 4.80, 10, 0.15],// TH-4490 x100
    ],
    2: [ // GJ-2025-0002 - AutoPartes del Sur
      [3, 48, 4.20, 0, 0.25],   // AF-2518 x48
      [10, 50, 11.50, 5, 1.15], // BK-7742 x50
      [34, 10, 58.00, 0, 3.80], // STR-7800 x10
      [43, 20, 55.00, 5, 6.00], // CLK-5501 x20
    ],
    3: [ // GJ-2025-0003 - Import Parts CR
      [2, 96, 3.80, 0, 0.32],   // FL-3614 x96
      [5, 48, 5.80, 0, 0.20],   // CF-1098 x48
      [13, 24, 9.80, 0, 1.00],  // BK-5567 x24
      [19, 48, 8.50, 0, 0.45],  // TRE-556 x48
      [37, 24, 18.00, 5, 0.40], // IGC-880 x24
    ],
    4: [ // GJ-2025-0004 - Motorepuestos HN
      [4, 48, 4.50, 0, 0.28],   // AF-3301 x48
      [11, 20, 18.50, 0, 4.50], // BK-9923 x20
      [16, 12, 22.00, 0, 2.80], // SA-4421 x12
      [23, 24, 10.50, 0, 0.32], // BND-6PK1880 x24
      [27, 20, 15.00, 0, 1.50], // WP-1670 x20
      [41, 200, 2.50, 10, 0.08],// RC-001 x200
    ],
    5: [ // GJ-2025-0005 - AutoRepuestos del Caribe (2nd order)
      [1, 48, 3.50, 5, 0.30],   // FL-820S x48
      [6, 48, 5.50, 0, 0.18],   // CF-2240 x48
      [14, 50, 9.50, 0, 0.95],  // BK-5580 x50
      [35, 6, 72.00, 0, 5.00],  // ALT-3390 x6
      [39, 8, 48.00, 0, 5.20],  // RAD-2050 x8
    ],
    6: [ // GJ-2025-0006 - Mega Auto Parts
      [7, 24, 6.50, 0, 0.35],   // FF-3312 x24
      [8, 24, 7.20, 0, 0.38],   // FF-4401 x24
      [15, 10, 35.00, 5, 2.20], // BK-1100 x10
      [26, 20, 18.00, 0, 0.40], // BND-TB312 x20
      [30, 10, 32.00, 0, 0.60], // PR-2233 x10
      [44, 12, 52.00, 0, 5.50], // CLK-5520 x12
    ],
    7: [ // GJ-2025-0007 - Repuestos Express GT
      [3, 24, 4.20, 0, 0.25],   // AF-2518 x24
      [9, 24, 12.00, 5, 1.20],  // BK-7741 x24
      [17, 24, 19.50, 0, 2.50], // SA-4455 x24
      [42, 100, 2.80, 0, 0.08], // RC-002 x100
    ],
    8: [ // GJ-2025-0008 - Caribbean Auto Supply
      [1, 48, 3.50, 0, 0.30],   // FL-820S x48
      [2, 48, 3.80, 0, 0.32],   // FL-3614 x48
      [12, 20, 17.80, 0, 4.30], // BK-9950 x20
      [20, 24, 9.20, 0, 0.50],  // TRE-557 x24
      [33, 4, 65.00, 0, 4.00],  // STR-7782 x4
    ],
    9: [ // GJ-2025-0009 - Frenos y Más
      [9, 50, 12.00, 0, 1.20],  // BK-7741 x50
      [10, 50, 11.50, 0, 1.15], // BK-7742 x50
      [11, 20, 18.50, 0, 4.50], // BK-9923 x20
      [13, 24, 9.80, 0, 1.00],  // BK-5567 x24
    ],
    10: [ // GJ-2025-0010 - Partes Tica
      [5, 24, 5.80, 0, 0.20],   // CF-1098 x24
      [24, 12, 7.50, 0, 0.18],  // BND-4PK890 x12
      [25, 12, 8.20, 0, 0.22],  // BND-5PK1140 x12
    ],
    11: [ // GJ-2025-0011 - Repuestos Trinidad
      [1, 24, 3.50, 0, 0.30],   // FL-820S x24
      [3, 12, 4.20, 0, 0.25],   // AF-2518 x12
      [9, 12, 12.00, 0, 1.20],  // BK-7741 x12
      [19, 24, 8.50, 0, 0.45],  // TRE-556 x24
      [29, 48, 4.80, 0, 0.15],  // TH-4490 x48
    ],
    12: [ // GJ-2025-0012 - AutoPartes del Sur (Cancelled)
      [36, 8, 68.00, 0, 4.80],  // ALT-3412 x8
      [40, 4, 85.00, 0, 7.50],  // RAD-3378 x4
      [31, 6, 45.00, 0, 0.80],  // GK-5590 x6
    ],
  };

  // Discount percents per quote (global)
  const quoteDiscounts = {
    1: 10, 2: 5, 3: 0, 4: 8, 5: 5, 6: 0, 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0
  };

  const insertQuotes = db.transaction(() => {
    for (let qi = 0; qi < quotes.length; qi++) {
      const q = quotes[qi];
      const qIdx = qi + 1;
      const items = quoteItemsData[qIdx];
      const globalDiscount = quoteDiscounts[qIdx] || 0;

      let subtotal = 0;
      let totalWeight = 0;
      let totalItems = 0;

      const lineResults = [];

      for (const [productId, qty, unitPrice, lineDisc, weightPerUnit] of items) {
        const lineGross = qty * unitPrice;
        const lineDiscAmount = lineGross * (lineDisc / 100);
        const lineTotal = lineGross - lineDiscAmount;
        const weightSub = weightPerUnit * qty;
        subtotal += lineTotal;
        totalWeight += weightSub;
        totalItems += qty;
        lineResults.push({ product_id: productId, quantity: qty, unit_price: unitPrice, discount_percent: lineDisc, line_total: Math.round(lineTotal * 100) / 100, weight_subtotal: Math.round(weightSub * 100) / 100 });
      }

      subtotal = Math.round(subtotal * 100) / 100;
      const discountAmount = Math.round(subtotal * (globalDiscount / 100) * 100) / 100;
      const total = Math.round((subtotal - discountAmount) * 100) / 100;
      totalWeight = Math.round(totalWeight * 100) / 100;

      insertQuote.run({
        quote_number: q.quote_number,
        client_id: q.client_id,
        status: q.status,
        subtotal,
        discount_percent: globalDiscount,
        discount_amount: discountAmount,
        total,
        total_weight_kg: totalWeight,
        total_items: totalItems,
        notes: q.notes,
        valid_until: q.valid_until,
        created_at: q.created_at,
      });

      for (const line of lineResults) {
        insertQuoteItem.run({ quote_id: qIdx, ...line });
      }
    }
  });

  insertQuotes();

  console.log(`  → ${products.length} productos insertados`);
  console.log(`  → ${applications.length} aplicaciones insertadas`);
  console.log(`  → ${clients.length} clientes insertados`);
  console.log(`  → ${suppliers.length} proveedores insertados`);
  console.log(`  → ${quotes.length} cotizaciones con items insertadas`);
};
