import { CheckCircle, AlertTriangle, XCircle, ShieldCheck } from 'lucide-react';

export default function StatusBadge({ status, type = 'default' }) {
  // Types: verified, risk, protocol
  
  if (type === 'verified') {
    const isSuccess = status === 'Verified' || status === 'Successful' || status === true;
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium border ${isSuccess ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
        {isSuccess ? <CheckCircle className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
        {isSuccess ? 'Verified' : 'Failed'}
      </span>
    );
  }

  if (type === 'risk') {
    let color = 'bg-gray-100 text-gray-800 border-gray-200';
    let icon = null;
    if (status === 'LOW') { color = 'bg-green-100 text-green-800 border-green-200'; icon = <ShieldCheck className="w-3 h-3 mr-1"/>; }
    if (status === 'MEDIUM' || status === 'STEP-UP') { color = 'bg-yellow-100 text-yellow-800 border-yellow-200'; icon = <AlertTriangle className="w-3 h-3 mr-1"/>; }
    if (status === 'HIGH' || status === 'BLOCK') { color = 'bg-red-100 text-red-800 border-red-200'; icon = <XCircle className="w-3 h-3 mr-1"/>; }
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium border ${color}`}>
        {icon}
        {status}
      </span>
    );
  }

  if (type === 'protocol') {
    return (
      <span className="inline-flex items-center px-3 py-1 rounded bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold shadow-sm">
        <ShieldCheck className="w-4 h-4 mr-1"/>
        {status}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
      {status}
    </span>
  );
}
