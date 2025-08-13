import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Success = () => {
  const navigate = useNavigate();
  const [celebrate, setCelebrate] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setCelebrate(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Simple confetti effect using CSS
  const Confetti = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
            opacity: celebrate ? 1 : 0,
            transition: 'opacity 1s ease-out',
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      {celebrate && <Confetti />}
      
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-md transform transition-all duration-500 hover:scale-[1.02]">
        <div className="bg-gradient-to-r from-green-400 to-blue-500 p-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
            <span className="text-4xl">✓</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Payment Successful!</h1>
        </div>
        
        <div className="p-6">
          <div className="text-center mb-6">
            <p className="text-gray-600 mb-4">
              Thank you for your purchase. Your order has been confirmed and will be shipped soon.
            </p>
            
            <div className="animate-bounce mb-6">
              <span className="text-6xl">🎁</span>
            </div>
          </div>
          
          <div className="space-y-3 mb-6">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Order Status</span>
              <span className="font-medium text-green-600">Completed</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Delivery</span>
              <span className="font-medium">2-3 business days</span>
            </div>
          </div>
          
          <button
            onClick={() => navigate('/')}
            className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Continue Shopping
          </button>
          
          <p className="mt-4 text-center text-sm text-gray-500">
            We've sent the receipt to your email
          </p>
        </div>
      </div>
    </div>
  );
};

export default Success;