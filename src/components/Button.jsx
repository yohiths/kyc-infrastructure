export default function Button({ children, variant = 'primary', className = '', onClick, disabled, type="button" }) {
  const baseStyle = "font-semibold py-2 px-4 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-iob-blue hover:bg-blue-800 text-white focus:ring-iob-blue",
    danger: "bg-iob-red hover:bg-red-700 text-white focus:ring-iob-red",
    outline: "bg-transparent border-2 border-iob-blue text-iob-blue hover:bg-blue-50 focus:ring-iob-blue",
    yellow: "bg-[#f4cd00] hover:bg-yellow-500 text-gray-900 focus:ring-yellow-400"
  };

  return (
    <button
      type={type}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
