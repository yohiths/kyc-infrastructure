import { useNavigate, Navigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import { ShieldCheck, Fingerprint, Banknote, UserCheck } from 'lucide-react';

export default function CustomerDashboard() {
  const { userData } = useAppContext();
  const navigate = useNavigate();

  if (!userData?.token_id) {
    return <Navigate to="/customer" />;
  }

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-iob-blue">My Identity Dashboard</h1>
        <StatusBadge status="Blockchain + ZKP Secured" type="protocol" />
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2">
          <Card className="h-full">
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
              <div>
                <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Token ID</span>
                <span className="font-mono bg-gray-100 px-2 py-1 border border-gray-200 text-lg">{userData.token_id}</span>
              </div>
              <div>
                <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">CKYC ID</span>
                <span className="font-mono bg-gray-100 px-2 py-1 border border-gray-200 text-lg">CKYC{Math.floor(Math.random() * 100000000)}</span>
              </div>
              <div className="col-span-2">
                <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Zero-Knowledge Identity Hash</span>
                <span className="font-mono text-sm bg-gray-900 text-green-400 px-3 py-2 block border border-gray-700 w-full overflow-x-auto">
                  {userData.hash || '0x5b3c8f1e9d2a4b6c8f1e9d2a4b6c8f1e9d2a4b6c'}
                </span>
                <p className="text-xs text-gray-500 mt-2">Your identity is verified securely without sharing personal data.</p>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="flex flex-col gap-6">
          <Card title="Trust Score" className="text-center pb-6" headerColor="bg-iob-blue text-white">
            <div className="text-5xl font-bold text-iob-blue mt-4">98<span className="text-2xl text-gray-400">/100</span></div>
            <div className="mt-4"><StatusBadge status="LOW" type="risk" /></div>
            <p className="text-xs text-gray-500 mt-3 font-semibold uppercase">Customer Risk Category</p>
          </Card>
        </div>
      </div>

      <h2 className="text-xl font-bold text-iob-blue mb-4 border-b border-gray-300 pb-2">Verification Proofs</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-l-4 border-green-500 p-4 shadow-sm flex items-center">
          <Banknote className="text-green-500 w-8 h-8 mr-3" />
          <div>
            <div className="font-bold text-gray-800">PAN Verified</div>
            <div className="text-xs text-gray-500 mt-1">NSDL Connected</div>
          </div>
        </div>
        <div className="bg-white border-l-4 border-green-500 p-4 shadow-sm flex items-center">
          <Fingerprint className="text-green-500 w-8 h-8 mr-3" />
          <div>
            <div className="font-bold text-gray-800">Aadhaar Verified</div>
            <div className="text-xs text-gray-500 mt-1">UIDAI Matrix</div>
          </div>
        </div>
        <div className="bg-white border-l-4 border-green-500 p-4 shadow-sm flex items-center">
          <UserCheck className="text-green-500 w-8 h-8 mr-3" />
          <div>
            <div className="font-bold text-gray-800">CKYC Registered</div>
            <div className="text-xs text-gray-500 mt-1">CERSAI Ledger</div>
          </div>
        </div>
        <div className="bg-white border-l-4 border-green-500 p-4 shadow-sm flex items-center">
          <ShieldCheck className="text-green-500 w-8 h-8 mr-3" />
          <div>
            <div className="font-bold text-gray-800">Face Match</div>
            <div className="text-xs text-gray-500 mt-1">Liveness = 99%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
