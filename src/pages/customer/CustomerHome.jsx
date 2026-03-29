import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { UserPlus, Users, Info } from 'lucide-react';

export default function CustomerHome() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold text-iob-blue mb-8 border-b pb-2">Welcome to Digital KYC Portal</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card title="New Registration" headerColor="text-white bg-iob-blue" className="text-center h-full flex flex-col">
          <div className="py-8 flex flex-col items-center flex-grow justify-center text-gray-600">
            <UserPlus size={64} className="mb-4 text-iob-blue" />
            <p className="mb-6 px-4">Create your secure digital identity using Aadhaar and PAN. Your data will be encrypted and verified without storing raw copies.</p>
            <Button onClick={() => navigate('/customer/kyc')} className="w-full max-w-xs uppercase">
              Create New KYC
            </Button>
          </div>
        </Card>

        <Card title="Network & Existing" headerColor="text-white bg-iob-blue" className="text-center h-full flex flex-col">
          <div className="py-8 flex flex-col items-center flex-grow justify-center text-gray-600">
            <Users size={64} className="mb-4 text-iob-blue" />
            <p className="mb-6 px-4">View the network of existing registered and verified users. Powered by ZKP to ensure absolute privacy.</p>
            <Button onClick={() => navigate('/customer/users')} variant="outline" className="w-full max-w-xs uppercase">
              View Existing KYC Users
            </Button>
          </div>
        </Card>
      </div>
      
      <div className="mt-8 bg-yellow-50 border border-yellow-200 p-4 flex text-sm text-yellow-800 shadow-sm">
        <Info className="w-5 h-5 mr-3 flex-shrink-0 text-yellow-600" />
        <p>
          <strong>Security Notice:</strong> The Indian Overseas Bank Digital KYC portal utilizes advanced AI risk monitoring, Blockchain registry, and Zero-Knowledge Proofs to verify identity while mitigating data theft risks.
        </p>
      </div>
    </div>
  );
}
