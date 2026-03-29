import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import { useAppContext } from '../../context/AppContext';
import { Camera, CheckSquare, UploadCloud } from 'lucide-react';

const TOTAL_STEPS = 7;

export default function KycWizard() {
  const navigate = useNavigate();
  const { setUserData } = useAppContext();
  
  const [currentSection, setCurrentSection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingSequence = [
    "Validating Aadhaar & PAN...",
    "Performing CKYC verification...",
    "Matching facial biometrics...",
    "Generating blockchain token...",
    "Creating ZKP credential..."
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API flow with ZKP/Blockchain simulation
    let step = 0;
    const interval = setInterval(() => {
      setLoadingStep(step);
      step++;
      
      if (step > loadingSequence.length) {
        clearInterval(interval);
        
        // Setup mock user token data
        const m = Math.random().toString(16).substring(2, 10);
        setUserData({
          token_id: `TKN-${m.toUpperCase()}`,
          hash: `0x${Math.random().toString(16).substring(2, 64)}`,
          status: 'verified'
        });
        
        navigate('/customer/dashboard');
      }
    }, 1200);
  };

  const nextSection = () => setCurrentSection(Math.min(currentSection + 1, TOTAL_STEPS));
  const prevSection = () => setCurrentSection(Math.max(currentSection - 1, 1));

  return (
    <div className="max-w-3xl mx-auto py-8 relative">
      <h1 className="text-2xl font-bold text-iob-blue mb-2 text-center">Indian Overseas Bank</h1>
      <h2 className="text-xl text-gray-600 mb-8 border-b pb-4 text-center">Digital KYC (RBI Compliant)</h2>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-2 mb-8 relative">
        <div 
          className="bg-iob-red h-2 transition-all duration-300 relative" 
          style={{ width: `${(currentSection / TOTAL_STEPS) * 100}%` }}
        >
        </div>
      </div>

      <Card title={`Step ${currentSection} of ${TOTAL_STEPS}`} headerColor="bg-iob-blue text-white">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* SECTION 1 – CUSTOMER IDENTIFICATION */}
          {currentSection === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-bold text-lg text-gray-800 border-b pb-2">Customer Identification</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700">Full Name</label><input type="text" required className="mt-1 block w-full border border-gray-300 p-2 focus:ring-iob-blue focus:border-iob-blue" /></div>
                <div><label className="block text-sm font-medium text-gray-700">Date of Birth</label><input type="date" required className="mt-1 block w-full border border-gray-300 p-2 focus:ring-iob-blue focus:border-iob-blue" /></div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Gender</label>
                  <select className="mt-1 block w-full border border-gray-300 p-2 focus:ring-iob-blue focus:border-iob-blue bg-white">
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div><label className="block text-sm font-medium text-gray-700">Nationality</label><input type="text" readOnly value="Indian" className="mt-1 block w-full border border-gray-300 p-2 bg-gray-100" /></div>
                <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700">Father's Name</label><input type="text" required className="mt-1 block w-full border border-gray-300 p-2" /></div>
              </div>
            </div>
          )}

          {/* SECTION 2 – OFFICIAL VALID DOCUMENT (OVD) */}
          {currentSection === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-bold text-lg text-gray-800 border-b pb-2">Official Valid Document (OVD)</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Aadhaar Number (12 digits)</label>
                  <input type="text" pattern="\d{12}" required placeholder="XXXX XXXX XXXX" className="mt-1 block w-full border border-gray-300 p-2 tracking-widest" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">PAN Number</label>
                  <input type="text" pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}" required placeholder="ABCDE1234F" className="mt-1 block w-full border border-gray-300 p-2 uppercase tracking-widest" />
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3 – ADDRESS DETAILS */}
          {currentSection === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-bold text-lg text-gray-800 border-b pb-2">Address Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700">Address Line</label><input type="text" required className="mt-1 block w-full border border-gray-300 p-2" /></div>
                <div><label className="block text-sm font-medium text-gray-700">City</label><input type="text" required className="mt-1 block w-full border border-gray-300 p-2" /></div>
                <div><label className="block text-sm font-medium text-gray-700">State</label><input type="text" required className="mt-1 block w-full border border-gray-300 p-2" /></div>
                <div><label className="block text-sm font-medium text-gray-700">Pincode</label><input type="text" pattern="\d{6}" required className="mt-1 block w-full border border-gray-300 p-2" /></div>
              </div>
            </div>
          )}

          {/* SECTION 4 – CONTACT DETAILS */}
          {currentSection === 4 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-bold text-lg text-gray-800 border-b pb-2">Contact Details</h3>
              <div className="space-y-4">
                <div><label className="block text-sm font-medium text-gray-700">Mobile Number</label><input type="tel" required placeholder="+91" className="mt-1 block w-full border border-gray-300 p-2" /></div>
                <div><label className="block text-sm font-medium text-gray-700">Email ID</label><input type="email" required className="mt-1 block w-full border border-gray-300 p-2" /></div>
              </div>
            </div>
          )}

          {/* SECTION 5 – OCCUPATION & FINANCIAL PROFILE */}
          {currentSection === 5 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-bold text-lg text-gray-800 border-b pb-2">Occupation & Financial Profile</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Occupation</label>
                  <select required className="mt-1 block w-full border border-gray-300 p-2 bg-white">
                    <option value="">Select...</option>
                    <option>Student</option><option>Salaried</option><option>Self-employed</option><option>Business</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Annual Income</label>
                  <select required className="mt-1 block w-full border border-gray-300 p-2 bg-white">
                    <option value="">Select...</option>
                    <option>&lt;2.5L</option><option>2.5–5L</option><option>5–10L</option><option>&gt;10L</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 6 – KYC TYPE */}
          {currentSection === 6 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-bold text-lg text-gray-800 border-b pb-2">KYC Type</h3>
              <div className="p-4 border-2 border-iob-blue bg-blue-50 flex items-center">
                <input type="radio" checked readOnly className="w-5 h-5 text-iob-blue" />
                <div className="ml-3">
                  <span className="block font-bold text-iob-blue">Full KYC</span>
                  <span className="text-sm text-gray-600">Requires ZKP processing and Biometric mapping.</span>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 7 – VERIFICATION */}
          {currentSection === 7 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="font-bold text-lg text-gray-800 border-b pb-2">Verification via ZKP Model</h3>
              
              <div className="border border-dashed border-gray-400 p-8 text-center bg-gray-50 flex flex-col items-center cursor-pointer hover:bg-gray-100 transition-colors">
                <Camera size={48} className="text-gray-400 mb-2"/>
                <span className="font-semibold text-gray-700">Upload Selfie</span>
                <span className="text-xs text-gray-500 mt-1">Liveness detection enabled</span>
              </div>

              <div className="flex items-start bg-yellow-50 p-3 border border-yellow-200">
                <input type="checkbox" required className="mt-1 w-4 h-4 text-iob-blue" id="confirm" />
                <label htmlFor="confirm" className="ml-3 text-sm text-gray-800">
                  <strong>I confirm the details are correct.</strong> I consent to my identity being stored securely on the ledger via cryptographic proof without exposing underlying data.
                </label>
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-gray-200 flex justify-between mt-8">
            <Button variant="outline" onClick={prevSection} disabled={currentSection === 1}>Back</Button>
            {currentSection < TOTAL_STEPS ? (
              <Button onClick={nextSection} type="button">Next step</Button>
            ) : (
              <Button type="submit" variant="danger" disabled={isSubmitting}>
                <UploadCloud className="w-4 h-4 inline mr-2"/>
                Submit KYC
              </Button>
            )}
          </div>
        </form>
      </Card>

      {isSubmitting && (
        <Loader steps={loadingSequence} currentStep={loadingStep} message="Securing identity with ZKP..." />
      )}
    </div>
  );
}
