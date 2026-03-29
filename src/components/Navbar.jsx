import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Shield, LayoutDashboard, FileText, Database, Network } from 'lucide-react';

export default function Navbar() {
  const { role, setRole, setUserData } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    setRole(null);
    setUserData({ token_id: null });
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm py-4">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Mocked IOB Logo Section */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
          <img src="/logo.png" alt="IOB Logo" className="h-12 w-auto" onError={(e) => {
            e.target.onerror = null; 
            // Fallback if no logo is available
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'block';
          }} />
          <div style={{display: 'none'}} className="font-bold text-iob-blue leading-tight flex flex-col items-center border border-iob-blue px-2 py-1">
            <span className="text-xl">IOB</span>
            <span className="text-[0.6rem]">Indian Overseas Bank</span>
          </div>
        </div>

        {/* Navigation Links based on Role */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-semibold text-iob-blue">
          {role === 'customer' && (
            <>
              <Link to="/customer" className="hover:text-iob-red flex items-center gap-1"><FileText size={16}/> Customer Home</Link>
              <Link to="/customer/dashboard" className="hover:text-iob-red flex items-center gap-1"><LayoutDashboard size={16}/> Dashboard</Link>
              <Link to="/customer/users" className="hover:text-iob-red flex items-center gap-1"><Network size={16}/> Verify Network</Link>
            </>
          )}

          {role === 'admin' && (
            <>
              <Link to="/admin" className="hover:text-iob-red flex items-center gap-1"><LayoutDashboard size={16}/> Admin Dashboard</Link>
              <Link to="/risk" className="hover:text-iob-red flex items-center gap-1"><Shield size={16}/> AI Risk</Link>
              <Link to="/blockchain" className="hover:text-iob-red flex items-center gap-1"><Database size={16}/> Blockchain</Link>
              <Link to="/federated" className="hover:text-iob-red flex items-center gap-1"><Network size={16}/> Federated Network</Link>
            </>
          )}

          {!role && (
            <div className="text-gray-500 font-normal">Please login to access services</div>
          )}

          {role && (
            <button onClick={handleLogout} className="ml-4 border border-iob-red text-iob-red px-3 py-1 hover:bg-iob-red hover:text-white transition-colors text-sm">
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
