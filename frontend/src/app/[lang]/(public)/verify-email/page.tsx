// page.tsx

import axios from "axios";
import VerifyEmailSuccess from "@/components/Auth/VeriftEmail/VerifyEmailSuccess";
import VerifyEmailError from "@/components/Auth/VeriftEmail/VerifyEmailError";

// Komponenti 'async' olaraq təyin edirik
// Next.js 'searchParams' obyektini avtomatik olaraq prop kimi ötürür
export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  const token = searchParams.token;

  // Əgər URL-də token yoxdursa, birbaşa xəta komponentini göstər
  if (!token) {
    return <VerifyEmailError />;
  }

  try {
    // API sorğusunu birbaşa serverdə göndəririk
    await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/verify-email`,
      { verify_email_token: token }
    );
    
    // Uğurlu olarsa, birbaşa Success komponentini return edirik
    return <VerifyEmailSuccess />;
  } catch (error) {
    console.error("Email verification failed on server:", error);
    
    // Xəta olarsa, birbaşa Error komponentini return edirik
    return <VerifyEmailError />;
  }
}