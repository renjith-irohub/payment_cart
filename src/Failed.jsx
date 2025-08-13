import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Failed = () => {
  const navigate = useNavigate();
  const [shake, setShake] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShake(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Simple error pulse effect
  const ErrorPulse = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-64 h-64 rounded-full bg-red-100 opacity-0"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            animation: `pulse ${i * 0.3}s ease-out`,
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center p-4">
      <style>
        {`
          @keyframes pulse {
            0% { transform: translate(-50%, -50%) scale(0); opacity: 0.6; }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
          }
        `}
      </style>

      <ErrorPulse />

      <div className={`bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-md transition-all duration-300 ${shake ? 'animate-shake' : ''}`}>
        <div className="bg-gradient-to-r from-red-400 to-pink-500 p-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
            <span className="text-4xl">✕</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Payment Failed</h1>
        </div>
        
        <div className="p-6">
          <div className="text-center mb-6">
            <p className="text-gray-600 mb-4">
              We couldn't process your payment. Please check your payment details and try again.
            </p>
            
            <div className="mb-6">
              <span className="text-6xl">💔</span>
            </div>
          </div>
          
          <div className="space-y-3 mb-6">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Status</span>
              <span className="font-medium text-red-600">Declined</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Reason</span>
              <span className="font-medium">Payment error</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex-1 py-3 px-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Try Again
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-lg transition-all duration-300"
            >
              Continue Shopping
            </button>
          </div>
          
          <p className="mt-4 text-center text-sm text-gray-500">
            Need help? Contact our support team
          </p>
        </div>
      </div>
    </div>
  );
};

export default Failed;