import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import SignalBar from '../../components/SignalBar';
import Button from '../../components/Button';
import { Database, ShieldCheck, Activity } from 'lucide-react';

export default function AdminUserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock scoring based on the id for demo
  const isHighRisk = id && id.includes('N3O4'); // Hardcoded suspicious user from mock
  const riskScore = isHighRisk ? 82 : 12;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">&lt; Back to Registry</Button>
          <h1 className="text-2xl font-bold text-iob-blue">User Inspection: <span className="font-mono text-gray-700">{id}</span></h1>
        </div>
        <StatusBadge status={isHighRisk ? 'HIGH' : 'LOW'} type="risk" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        
        {/* 1. BLOCKCHAIN STATUS */}
        <Card title="Ledger Verification" headerColor="bg-iob-blue text-white" className="h-full">
          <div className="flex items-center mb-4">
            <Database className="w-10 h-10 text-iob-lightBlue mr-4" />
            <div>
              <div className="font-bold text-gray-800 text-lg">Blockchain Status</div>
              <p className="text-sm text-gray-500">Distributed Identity Network</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm font-semibold text-gray-600">Storage</span>
              <span className="text-sm font-bold text-green-700 bg-green-50 px-2 py-1">Stored on blockchain</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm font-semibold text-gray-600">Integrity</span>
              <span className="text-sm font-bold text-green-700 bg-green-50 px-2 py-1">Immutable record</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm font-semibold text-gray-600">Tx Hash</span>
              <span className="font-mono text-xs text-gray-500">0x8f1e9d2a...4b6c</span>
            </div>
          </div>
        </Card>

        {/* 2. ZKP VERIFICATION PANEL */}
        <Card title="Zero-Knowledge Proofs" headerColor="bg-iob-blue text-white" className="h-full">
          <div className="flex items-center mb-4">
            <ShieldCheck className="w-10 h-10 text-iob-blue mr-4" />
            <div>
              <div className="font-bold text-gray-800 text-lg">ZKP Panel</div>
              <p className="text-xs text-iob-blue font-bold px-2 py-1 bg-blue-50 border border-blue-200 inline-block mt-1">Proof Verified</p>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 border border-gray-200 mt-4 h-[120px] overflow-auto text-sm font-mono text-gray-800">
            {'>'} Initializing zk-SNARK verifier... <br/>
            {'>'} Checking public parameters... OK <br/>
            {'>'} Validating proof against target hash... <br/>
            {'>'} Proof is mathematically valid. <br/>
            <span className="text-green-600 font-bold">{'>'} Cryptographic challenge-response validating successfully.</span>
          </div>

          <p className="text-sm mt-4 text-gray-600 bg-yellow-50 p-2 border-l-4 border-yellow-400">
            <strong>ADMIN NOTE:</strong> Identity verified using cryptographic challenge-response without exposing personal data. PII remains encrypted with the issuer.
          </p>
        </Card>

        {/* 3. AI MONITORING PANEL */}
        <div className="md:col-span-2">
          <Card title="AI Telemetry & Risk Signals" headerColor="bg-iob-red text-white">
            <div className="flex grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              
              <div className="col-span-1 text-center border-r border-gray-200 pr-4">
                <Activity className="w-16 h-16 mx-auto text-gray-400 mb-2" />
                <div className="text-5xl font-bold mb-2 text-gray-800">{riskScore}</div>
                <div className="text-sm font-bold uppercase text-gray-500 mb-2">Overall Risk Score</div>
                <StatusBadge status={isHighRisk ? 'BLOCK' : 'LOW'} type="risk" />
              </div>

              <div className="col-span-2 space-y-2">
                <div className="text-sm font-bold border-b pb-2 mb-4">Real-time Signal Breakdown</div>
                
                <SignalBar label="BCS" value={isHighRisk ? 85 : 12} />
                <SignalBar label="BSS" value={isHighRisk ? 92 : 8} />
                <SignalBar label="LPCS" value={isHighRisk ? 15 : 98} />
                <SignalBar label="PAS" value={isHighRisk ? 40 : 5} />
                
                <div className="mt-4 text-xs text-gray-500 grid grid-cols-2 gap-2 border-t pt-4">
                  <div><strong>BCS:</strong> Biometric Consistency Score</div>
                  <div><strong>BSS:</strong> Behavioral Suspicion Score</div>
                  <div><strong>LPCS:</strong> Live Presence Confidence</div>
                  <div><strong>PAS:</strong> Physical Anomaly Signal (Hardware)</div>
                </div>
              </div>
              
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
