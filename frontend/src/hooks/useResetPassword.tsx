"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { ResetPasswordSchema, ResetPasswordScemaType} from "@/lib/zodValidation/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useState } from "react";
import axios from "axios";
import { useSearchParams } from 'next/navigation'
import useError from "./useError";

const useResetPassword = () => {
  const { errorFunc } = useError();
  const [isLoading, setIsLoading] = useState(false);
  const tokenParams = useSearchParams()
  const verify_password_token = tokenParams.get('token')
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordScemaType>({ resolver: zodResolver(ResetPasswordSchema) });

  const onSubmit: SubmitHandler<ResetPasswordScemaType> = async (data) => {
    setIsLoading(true);
    try {
      const requestData = {
        ...data,
        verify_password_token: verify_password_token
      };
     await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/reset-password`,requestData,{withCredentials: true})
      toast.success("Giriş uğurludur!");
      router.push("/login");
    } catch (error) {
      errorFunc(error)
    } finally {
      setIsLoading(false);
    }
  };

  return { register, handleSubmit, errors, onSubmit, isLoading };
};

export default useResetPassword;
