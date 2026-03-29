export default function SignalBar({ label, value, max = 100 }) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  
  let colorClass = 'bg-green-500';
  if (percent > 60) colorClass = 'bg-yellow-400';
  if (percent > 85) colorClass = 'bg-iob-red';

  return (
    <div className="mb-4 flex items-center">
      <div className="w-16 font-bold text-sm text-gray-700">{label}</div>
      <div className="flex-grow ml-4">
        <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden flex">
          <div 
            className={`h-full ${colorClass} transition-all duration-500 ease-in-out`} 
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
      <div className="w-12 text-right text-sm font-mono ml-2 text-gray-600">
        {value}
      </div>
    </div>
  );
}
