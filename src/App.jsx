import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import CustomerHome from './pages/customer/CustomerHome';
import KycWizard from './pages/customer/KycWizard';
import CustomerDashboard from './pages/customer/CustomerDashboard';
import UserList from './pages/customer/UserList';
import CustomerDetail from './pages/customer/CustomerDetail';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUserDetail from './pages/admin/AdminUserDetail';
import AiRiskDashboard from './pages/tools/AiRiskDashboard';
import BlockchainLedger from './pages/tools/BlockchainLedger';
import FederatedNetwork from './pages/tools/FederatedNetwork';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Navbar />
          <div className="w-full bg-iob-red h-2"></div>
          <main className="flex-grow max-w-7xl mx-auto w-full p-4 relative">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/customer" element={<CustomerHome />} />
              <Route path="/customer/kyc" element={<KycWizard />} />
              <Route path="/customer/dashboard" element={<CustomerDashboard />} />
              <Route path="/customer/users" element={<UserList />} />
              <Route path="/customer/user/:id" element={<CustomerDetail />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/user/:id" element={<AdminUserDetail />} />
              <Route path="/risk" element={<AiRiskDashboard />} />
              <Route path="/blockchain" element={<BlockchainLedger />} />
              <Route path="/federated" element={<FederatedNetwork />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
