"use client";

import axios from "axios";
import  { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const useVerifyEmail = () => {
  const [status, setStatus] = useState("loading");
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  useEffect(() => {
    const verifyUserEmail = async () => {
      if (!token) {
        setStatus("error");
        return;
      }

      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/verify-email`,
          { verify_email_token: token }
        );
        setStatus("success");
      } catch (error) {
        console.error("Email verification failed:", error);
        setStatus("error");
      }
    };

    verifyUserEmail();
  }, [token]);
  return {status}
};

export default useVerifyEmail;
