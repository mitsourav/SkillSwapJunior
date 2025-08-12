export function Button({ children, onClick, variant = 'default', disabled }) {
  const styles = variant === 'outline'
    ? 'border border-gray-400 text-gray-700'
    : 'bg-blue-500 text-white';
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`px-4 py-2 rounded \${styles} \${disabled ? 'opacity-50' : ''}\`}
    >
      {children}
    </button>
  );
}