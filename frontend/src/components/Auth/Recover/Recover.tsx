"use client";
import React, { useState, useEffect } from "react";
import { Mail, Clock, CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface RecoverDict {
  recover: Array<{
    check: string;
  }>;
  recoverTitle: string;
  recoverDescription: string;
  backToLoginPage: string;
}

const Recover = ({ dict }: { dict: RecoverDict}) => {
  const [timeLeft, setTimeLeft] = useState(300);
    
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <Mail className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              {dict.recoverTitle} 
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {dict.recoverDescription}
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Clock className="w-5 h-5 text-gray-500" />
            </div>
            <div className="text-center">
              <span className="text-3xl font-bold text-blue-600">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {dict.recover.map((check, index) => (
              <div className="flex items-start space-x-3" key={index}>
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-600">
                  {check.check}
                </p>
              </div>
            ))}
          </div>

          <Link
            href={"/login"}
            className="w-full py-3 px-4 rounded-xl font-semibold text-gray-600 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{dict.backToLoginPage}</span> 
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Recover;