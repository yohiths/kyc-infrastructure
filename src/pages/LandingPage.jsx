import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Card from '../components/Card';
import Button from '../components/Button';
import { ShieldCheck, UserCircle, Database, Lock } from 'lucide-react';

export default function LandingPage() {
  const { setRole } = useAppContext();
  const navigate = useNavigate();

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'customer') {
      navigate('/customer');
    } else {
      navigate('/admin');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-12 bg-white shadow-xl border border-gray-200">
      
      {/* Top Banner similar to the reference image */}
      <div className="bg-[#592c82] text-white p-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
        <div className="z-10 relative space-y-2">
          <h2 className="text-3xl font-bold">Don't be a Money Mule!</h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#f4cd00]">
            Your Bank Account = Your Money. Allowing others to receive or forward money through your bank account can land you in jail. Protect your account.
          </p>
        </div>
        <div className="opacity-20 absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-black to-transparent"></div>
        <Lock size={120} className="absolute right-10 opacity-30"/>
      </div>

      <div className="flex flex-col md:flex-row shadow-sm">
        {/* Important Info Section */}
        <div className="md:w-1/2 p-8 border-r border-gray-100 bg-gray-50 flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-iob-blue mb-4">Adaptive Portable KYC</h1>
          <p className="text-gray-600 mb-6 font-medium">
            AI + Blockchain + ZKP Secured Infrastructure
          </p>
          <ul className="space-y-4 text-sm text-gray-700">
            <li className="flex items-start"><ShieldCheck className="w-5 h-5 text-green-600 mr-2 shrink-0"/> Cryptographic challenge-response validation.</li>
            <li className="flex items-start"><Database className="w-5 h-5 text-iob-blue mr-2 shrink-0"/> Immutable tracking of identity hashes.</li>
            <li className="flex items-start"><UserCircle className="w-5 h-5 text-purple-600 mr-2 shrink-0"/> Zero-Knowledge proofs protect your privacy.</li>
          </ul>
        </div>

        {/* Login Selection */}
        <div className="md:w-1/2 p-6 flex flex-col justify-center space-y-6">
          <div className="flex w-full">
            <div className="bg-iob-blue text-white text-center py-2 flex-grow font-semibold cursor-pointer border-b-4 border-iob-blue">
              Personal Login
            </div>
            <div className="bg-[#0082c6] text-white text-center py-2 flex-grow font-semibold cursor-pointer border-b-4 border-[#0082c6] hover:bg-iob-blue transition-colors">
              Corporate Login
            </div>
          </div>
          
          <div className="bg-iob-red p-6 space-y-4 shadow-inner">
            <h3 className="text-white font-bold text-center border-b border-red-400 pb-2 mb-4">Access Portal</h3>
            
            <button 
              onClick={() => handleLogin('customer')}
              className="w-full bg-white hover:bg-gray-100 text-iob-red font-bold py-3 px-4 shadow-sm flex items-center justify-between"
            >
              <span>Login as Customer</span>
              <span>&gt;</span>
            </button>
            <button 
              onClick={() => handleLogin('admin')}
              className="w-full bg-white hover:bg-gray-100 text-iob-red font-bold py-3 px-4 shadow-sm flex items-center justify-between"
            >
              <span>Login as Admin (IOB)</span>
              <span>&gt;</span>
            </button>
            <div className="text-white text-xs text-center pt-2">
              <a href="#" className="underline">Register</a> | <a href="#" className="underline">Forgot Password?</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
