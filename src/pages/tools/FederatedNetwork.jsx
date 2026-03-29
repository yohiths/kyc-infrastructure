import { useState } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import { Network, Search } from 'lucide-react';

export default function FederatedNetwork() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = (e) => {
    e.preventDefault();
    if (!query) return;
    
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      // Mock result logic
      const isBad = query.includes('N3O4') || query.includes('X9Y0');
      
      setResult({
        token: query,
        risk: isBad ? 'HIGH' : 'LOW',
        rep: isBad ? 40 : 92,
        foundInNodes: isBad ? ['HDFC-02', 'ICICI-01'] : ['IOB-01', 'SBI-05']
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center mb-6 border-b pb-2">
        <Network className="w-8 h-8 text-iob-blue mr-3" />
        <h1 className="text-2xl font-bold text-iob-blue">Federated Inter-Bank Network</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <Card title="Query Network Node" headerColor="bg-iob-blue text-white">
            <form onSubmit={handleCheck} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Enter Token ID</label>
                <div className="flex shadow-sm">
                  <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                    TKN-
                  </span>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value.toUpperCase().replace('TKN-', ''))}
                    placeholder="e.g. A1B2C3D4"
                    className="flex-1 block w-full border border-gray-300 p-2 font-mono uppercase"
                  />
                </div>
              </div>
              <Button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2">
                {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Search size={18} />}
                Check Risk Across Banks
              </Button>
            </form>

            <div className="mt-6 bg-[#f0f9ff] border-l-4 border-iob-blue p-4 text-sm text-gray-700 shadow-sm">
              <strong className="block text-iob-blue mb-1">Confidentiality Assured</strong>
              No identity data shared across banks. Only cryptographic reputation proofs are queried using Zero-Knowledge.
            </div>
          </Card>
        </div>

        <div>
           {result && (
             <Card title="Network Consensus Response" headerColor={result.risk === 'HIGH' ? 'bg-iob-red text-white' : 'bg-green-600 text-white'} className="h-full animate-fadeIn">
               <div className="text-center pb-6 border-b border-gray-200">
                 <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Network Risk Status</div>
                 <div className="mb-4"><StatusBadge status={result.risk} type="risk" /></div>
                 
                 <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Global Reputation</div>
                 <div className="text-4xl font-bold">{result.rep}<span className="text-xl text-gray-400">/100</span></div>
               </div>

               <div className="pt-4">
                 <div className="text-xs font-bold text-gray-500 uppercase mb-2">Data Verified By:</div>
                 <div className="flex gap-2">
                   {result.foundInNodes.map(node => (
                     <span key={node} className="bg-gray-100 border border-gray-300 px-2 py-1 text-xs font-mono font-bold text-gray-700">{node}</span>
                   ))}
                 </div>
               </div>
             </Card>
           )}
           {!result && !loading && (
             <div className="h-full bg-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center p-8 text-center text-gray-500">
                Awaiting Query...
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
