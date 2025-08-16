import React from 'react';
import { XCircle } from 'lucide-react';

const VerifyEmailError = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-red-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Email Doğrulanmadı
        </h1>
        
        <p className="text-gray-600 mb-8">
          Email doğrulama zamanı xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.
        </p>
        
        <button className="w-full bg-red-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-red-700 transition-colors">
          Yenidən Cəhd Et
        </button>
      </div>
    </div>
  );
};

export default VerifyEmailError;