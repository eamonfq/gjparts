export default function Logo({ size = 'default' }) {
  return (
    <img
      src="https://gjparts.com/wp-content/uploads/2023/02/GJPartsLogo-1-1.png"
      alt="GJ Parts and More"
      className={size === 'small' ? 'h-8' : 'h-10'}
    />
  );
}
