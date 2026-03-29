import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import { ShieldAlert } from 'lucide-react';

const MOCK_USERS = [
  { id: 'TKN-A1B2C3D4', rep: 98, risk: 'LOW', status: 'Safe' },
  { id: 'TKN-N3O4P5Q6', rep: 40, risk: 'HIGH', status: 'Suspicious' },
  { id: 'TKN-F5G6H7I8', rep: 85, risk: 'MEDIUM', status: 'Safe' },
  { id: 'TKN-X9Y0Z1A2', rep: 12, risk: 'BLOCK', status: 'Suspicious' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex justify-between items-center mb-6 border-b pb-2">
        <h1 className="text-2xl font-bold text-iob-blue">Admin Command Center (IOB)</h1>
        <div className="text-sm font-semibold text-gray-500">Bank Node: IOB-MAIN-001</div>
      </div>

      {/* Alert Panel */}
      <div className="bg-red-50 border-l-4 border-iob-red p-4 mb-8 flex items-start shadow-sm">
        <ShieldAlert className="w-8 h-8 text-iob-red mr-4 shrink-0" />
        <div>
          <h2 className="text-iob-red font-bold text-lg flex items-center gap-2">
            ⚠ Suspicious Activity Detected
          </h2>
          <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-2 border border-red-200">
              <div className="text-xs font-bold text-gray-500 uppercase">Token ID</div>
              <div className="font-mono text-sm">TKN-N3O4P5Q6</div>
            </div>
            <div className="bg-white p-2 border border-red-200">
              <div className="text-xs font-bold text-gray-500 uppercase">Risk Level</div>
              <div><StatusBadge status="HIGH" type="risk" /></div>
            </div>
            <div className="bg-white p-2 border border-red-200 lg:col-span-2">
              <div className="text-xs font-bold text-gray-500 uppercase">Reason</div>
              <div className="text-sm text-red-800 font-semibold">Multiple failed biometric syncs (BSS Failure)</div>
            </div>
          </div>
        </div>
      </div>

      <Card title="User Registry" noPadding headerColor="bg-iob-blue text-white">
        <table className="w-full text-left">
          <thead className="bg-[#f8f9fa] border-b border-gray-200">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Token ID</th>
              <th className="p-4 font-semibold text-gray-600">Reputation Score</th>
              <th className="p-4 font-semibold text-gray-600">Risk Category</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
              <th className="p-4 font-semibold text-gray-600">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm">
            {MOCK_USERS.map((user) => (
              <tr key={user.id} className="hover:bg-blue-50 transition-colors">
                <td className="p-4 font-mono font-medium">{user.id}</td>
                <td className="p-4">{user.rep}/100</td>
                <td className="p-4"><StatusBadge status={user.risk} type="risk" /></td>
                <td className="p-4">
                  <span className={`font-bold ${user.status === 'Safe' ? 'text-green-600' : 'text-iob-red'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="p-4">
                  <button 
                    onClick={() => navigate(`/admin/user/${user.id}`)}
                    className="text-iob-blue font-semibold hover:underline"
                  >
                    Inspect Network Risk
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      
    </div>
  );
}
