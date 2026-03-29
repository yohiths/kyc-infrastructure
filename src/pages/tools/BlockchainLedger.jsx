import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import { Database } from 'lucide-react';

const MOCK_LEDGER = [
  { tk: 'TKN-A1B2C3D4', old: 80, new: 98, hash: '0x9a7b...12c4' },
  { tk: 'TKN-N3O4P5Q6', old: 95, new: 40, hash: '0x3e4d...88f1' },
  { tk: 'TKN-X9Y0Z1A2', old: 85, new: 12, hash: '0x1f2e...99a0' },
  { tk: 'TKN-F5G6H7I8', old: 85, new: 85, hash: '0x4b5c...77d2' }
];

export default function BlockchainLedger() {
  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="flex items-center mb-6 border-b border-gray-200 pb-2">
        <Database className="w-8 h-8 text-iob-blue mr-3" />
        <h1 className="text-2xl font-bold text-iob-blue">Blockchain Audit Ledger</h1>
      </div>

      <div className="flex justify-between items-center mb-4">
        <p className="text-gray-600">Continuous record of all identity mutations and reputation updates.</p>
        <span className="bg-green-100 text-green-800 font-bold px-3 py-1 border border-green-300 shadow-sm text-sm flex items-center">
          <Database size={16} className="mr-2" /> Immutable Blockchain Record
        </span>
      </div>

      <Card noPadding headerColor="bg-gray-800 text-white">
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Timestamp</th>
              <th className="p-4 font-semibold text-gray-600">Token ID</th>
              <th className="p-4 font-semibold text-gray-600 text-center">Old Reputation</th>
              <th className="p-4 font-semibold text-gray-600 text-center">New Reputation</th>
              <th className="p-4 font-semibold text-gray-600">Transaction Hash</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 font-mono text-sm">
            {MOCK_LEDGER.map((tx, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="p-4 text-gray-500">2026-03-{29 - idx} 14:0{idx}:00</td>
                <td className="p-4 font-bold text-iob-blue">{tx.tk}</td>
                <td className="p-4 text-center">{tx.old}</td>
                <td className="p-4 text-center flex items-center justify-center font-bold">
                  {tx.new < tx.old && <span className="text-iob-red mr-2">↓</span>}
                  {tx.new > tx.old && <span className="text-green-500 mr-2">↑</span>}
                  {tx.new === tx.old && <span className="text-gray-400 mr-2">=</span>}
                  <span className={tx.new < 50 ? 'text-iob-red' : 'text-green-600'}>{tx.new}</span>
                </td>
                <td className="p-4 text-gray-500">{tx.hash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
