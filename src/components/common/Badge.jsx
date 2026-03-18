export default function Badge({ type = 'safe', children, className = '' }) {
  const styles = {
    safe: 'bg-[#2ECC71] bg-opacity-15 text-[#2ECC71]',
    warning: 'bg-[#FFB347] bg-opacity-20 text-[#D4882A]',
    danger: 'bg-[#FF6B6B] bg-opacity-15 text-[#FF6B6B]',
    info: 'bg-[#6C63FF] bg-opacity-15 text-[#6C63FF]',
    teal: 'bg-[#4ECDC4] bg-opacity-15 text-[#4ECDC4]',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-badge text-xs font-inter font-medium ${styles[type] || styles.info} ${className}`}>
      {children}
    </span>
  );
}
