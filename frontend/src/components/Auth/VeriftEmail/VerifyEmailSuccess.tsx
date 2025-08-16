import React from 'react';
import { CheckCircle } from 'lucide-react';

const VerifyEmailSuccess= () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Email Uğurla Doğrulandı
        </h1>
        
        <p className="text-gray-600 mb-8">
          Email ünvanınız uğurla təsdiqləndi. İndi platformadan istifadə edə bilərsiniz.
        </p>
        
        <button className="w-full bg-blue-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
          Davam Et
        </button>
      </div>
    </div>
  );
};

export default VerifyEmailSuccess;