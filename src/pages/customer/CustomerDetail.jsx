import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import { MOCK_USERS } from './UserList';
import { Shield, EyeOff } from 'lucide-react';

export default function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const user = MOCK_USERS.find(u => u.id === id) || { id, rep: 90, risk: 'LOW' };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <Button variant="outline" onClick={() => navigate(-1)} className="mb-6">&lt; Back to List</Button>
      
      <Card title="Public Proof Detail" headerColor="bg-iob-blue text-white">
        <div className="flex items-start bg-[#f0f9ff] border border-blue-200 p-4 mb-6">
          <EyeOff className="text-iob-blue w-8 h-8 mr-4 shrink-0" />
          <div>
            <h4 className="font-bold text-iob-blue mb-1">Privacy Preserved View</h4>
            <p className="text-sm text-gray-700">Your identity is verified securely without sharing personal data. All PII is obfuscated.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 bg-gray-50 p-6 border border-gray-200">
          <div>
            <label className="block text-xs uppercase text-gray-500 font-bold mb-1">Network Token ID</label>
            <div className="font-mono text-lg">{user.id}</div>
          </div>
          <div>
            <label className="block text-xs uppercase text-gray-500 font-bold mb-1">Reputation Score</label>
            <div className="text-2xl font-bold text-iob-blue">{user.rep}/100</div>
          </div>
          <div className="col-span-2">
            <label className="block text-xs uppercase text-gray-500 font-bold mb-2">Risk Status</label>
            <StatusBadge status={user.risk} type="risk" />
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center text-green-700 bg-green-50 px-4 py-2 border border-green-200 font-semibold rounded shadow-sm">
            <Shield className="mr-2 w-5 h-5"/> Zero-Knowledge Proof Validated
          </div>
        </div>
      </Card>
    </div>
  );
}
