import { useState } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import SignalBar from '../../components/SignalBar';
import StatusBadge from '../../components/StatusBadge';
import { ShieldAlert, Activity } from 'lucide-react';

export default function AiRiskDashboard() {
  const [mode, setMode] = useState('NORMAL'); // 'NORMAL' | 'ATTACK'

  const scoreMap = {
    NORMAL: {
      score: 12,
      decision: 'LOW',
      message: 'User behavior matches expected patterns.',
      bcs: 10,
      bss: 5,
      lpcs: 95,
      pas: 8
    },
    ATTACK: {
      score: 87,
      decision: 'BLOCK',
      message: 'Behavioral anomaly detected. Possible bot attack or account takeover.',
      bcs: 85,
      bss: 92,
      lpcs: 20,
      pas: 75
    }
  };

  const current = scoreMap[mode];

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold text-iob-blue mb-2">Platform AI Risk Overview</h1>
      <p className="text-gray-600 mb-8 border-b pb-4">Real-time monitoring of session telemetry to prevent fraud.</p>

      <div className="flex gap-4 mb-8">
        <Button 
          variant={mode === 'NORMAL' ? 'primary' : 'outline'} 
          onClick={() => setMode('NORMAL')}
        >
          Simulate Normal Login
        </Button>
        <Button 
          variant={mode === 'ATTACK' ? 'danger' : 'outline'} 
          onClick={() => setMode('ATTACK')}
        >
          Simulate Attack
        </Button>
      </div>

      <Card 
        title={mode === 'ATTACK' ? "ATTACK DETECTED" : "SYSTEM SAFE"} 
        headerColor={mode === 'ATTACK' ? 'bg-iob-red text-white' : 'bg-green-600 text-white'}
      >
        <div className="grid md:grid-cols-3 gap-8 p-4 items-center">
          
          <div className="text-center border-r border-gray-200">
            <Activity className={`w-16 h-16 mx-auto mb-2 ${mode === 'ATTACK' ? 'text-iob-red animate-pulse' : 'text-green-500'}`} />
            <div className="text-6xl font-bold mb-2">{current.score}</div>
            <div className="text-sm font-bold uppercase text-gray-500 mb-2">Calculated Risk</div>
            <div><StatusBadge status={current.decision} type="risk" /></div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className={`p-4 rounded border ${mode === 'ATTACK' ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
              <div className="flex items-center gap-2 mb-2 font-bold text-gray-800">
                {mode === 'ATTACK' && <ShieldAlert className="text-iob-red" />}
                Decision Explanation
              </div>
              <p className={mode === 'ATTACK' ? 'text-iob-red' : 'text-green-800'}>
                {current.message}
              </p>
            </div>
            
            <div className="mt-6">
              <h4 className="font-bold border-b border-gray-200 pb-2 mb-4 text-sm uppercase text-gray-500">Live Telemetry Analysis</h4>
              <SignalBar label="BCS" value={current.bcs} />
              <SignalBar label="BSS" value={current.bss} />
              <SignalBar label="LPCS" value={current.lpcs} />
              <SignalBar label="PAS" value={current.pas} />
            </div>
          </div>

        </div>
      </Card>
      
      <div className="mt-8 bg-white p-6 border border-gray-200 text-sm shadow-sm space-y-2">
        <h3 className="font-bold text-iob-blue uppercase border-b pb-2 mb-4">Signal Glossary</h3>
        <ul className="grid grid-cols-2 gap-4">
          <li><span className="font-bold px-2 py-1 bg-gray-100 border border-gray-300 mr-2 rounded">BCS</span> Biometric Consistency Score - Compares historical face/finger inputs.</li>
          <li><span className="font-bold px-2 py-1 bg-gray-100 border border-gray-300 mr-2 rounded">BSS</span> Behavioral Suspicion Score - Keystroke dynamics and mouse movements.</li>
          <li><span className="font-bold px-2 py-1 bg-gray-100 border border-gray-300 mr-2 rounded">LPCS</span> Live Presence Confidence Score - Micro-expressions and 3D depth check.</li>
          <li><span className="font-bold px-2 py-1 bg-gray-100 border border-gray-300 mr-2 rounded">PAS</span> Physical Anomaly Signal - Hardware environment (emulator/VM detection).</li>
        </ul>
      </div>
    </div>
  );
}
