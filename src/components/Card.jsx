export default function Card({ title, children, className = '', noPadding = false, headerColor = "text-white bg-iob-blue" }) {
  return (
    <div className={`bg-white shadow-md border border-gray-200 overflow-hidden ${className}`}>
      {title && (
        <div className={`px-4 py-3 font-semibold ${headerColor}`}>
          {title}
        </div>
      )}
      <div className={noPadding ? '' : 'p-4'}>
        {children}
      </div>
    </div>
  );
}
