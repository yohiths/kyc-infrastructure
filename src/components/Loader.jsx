import { CheckCircle } from 'lucide-react';

export default function Loader({ steps, currentStep, message }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center loader-overlay">
      <div className="bg-white p-8 max-w-md w-full shadow-2xl border-t-4 border-iob-blue relative">
        <div className="text-center mb-6">
          <img src="/logo.png" alt="IOB" className="h-10 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-bold text-iob-blue mb-2">Processing KYC</h3>
          <p className="text-gray-500">{message}</p>
        </div>

        <div className="space-y-4">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div key={idx} className={`flex items-center ${isCompleted ? 'text-green-600' : isCurrent ? 'text-iob-blue' : 'text-gray-400'}`}>
                <div className="w-6 h-6 flex items-center justify-center mr-3">
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : isCurrent ? (
                    <div className="w-4 h-4 rounded-full border-2 border-iob-blue border-t-transparent animate-spin" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-gray-300" />
                  )}
                </div>
                <span className={`text-sm ${isCurrent ? 'font-bold' : ''}`}>{step}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
