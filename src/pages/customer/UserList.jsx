import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';

export const MOCK_USERS = [
  { id: 'TKN-A1B2C3D4', rep: 98, risk: 'LOW' },
  { id: 'TKN-F5G6H7I8', rep: 85, risk: 'MEDIUM' },
  { id: 'TKN-J9K0L1M2', rep: 92, risk: 'LOW' },
  { id: 'TKN-N3O4P5Q6', rep: 40, risk: 'HIGH' },
];

export default function UserList() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold text-iob-blue mb-6">Existing Verified Users</h1>
      <Card noPadding>
        <table className="w-full text-left">
          <thead className="bg-[#f8f9fa] border-b border-gray-200">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Token ID</th>
              <th className="p-4 font-semibold text-gray-600">Reputation Score</th>
              <th className="p-4 font-semibold text-gray-600">Risk Category</th>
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
                  <button 
                    onClick={() => navigate(`/customer/user/${user.id}`)}
                    className="text-iob-blue font-semibold hover:underline"
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <p className="text-sm text-gray-500 mt-4 italic text-center">
        Identities are masked. Only cryptographic proofs are viewable.
      </p>
    </div>
  );
}
