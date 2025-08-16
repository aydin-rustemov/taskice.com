"use client"
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  return (
    <div className="fixed top-4 left-4 z-50">
      <button
        onClick={handleGoBack}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-md hover:bg-gray-50 hover:shadow-lg transition-all duration-200 text-gray-700 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        Geri
      </button>
    </div>
  );
}