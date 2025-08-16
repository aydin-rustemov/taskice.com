"use clinet"
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "@/lib/firebaseConfig"; 
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const Google = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

    const handleGoogleSignIn = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const idToken = await user.getIdToken(); 
      
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/verify-google-token`,{idToken:idToken},{withCredentials:true})
      router.push("/dashboard")
    } catch (err) {
      console.error('Google ilə giriş xətası:', err);
      toast.error("ERROR")
     
    } finally {
      setLoading(false);
    }
  };

  const socialButtonClasses =
    `${loading?"cursor-not-allowed flex items-center justify-center w-full gap-3 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2":""}flex items-center justify-center w-full gap-3 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2`

  return (
    <div className="mt-8">
      <button className={socialButtonClasses} onClick={handleGoogleSignIn} disabled={loading}>
        <FcGoogle size={20} />
        <span>Google</span>
      </button>
    </div>
  );
};

export default Google;
