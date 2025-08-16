"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { ForgotSchema, ForgotScemaType} from "@/lib/zodValidation/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useState } from "react";
import axios from "axios";
import useError from "./useError";

const useForgot = () => {
  const { errorFunc } = useError();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotScemaType>({ resolver: zodResolver(ForgotSchema) });

  const onSubmit: SubmitHandler<ForgotScemaType> = async (data) => {
    setIsLoading(true);
    try {
     await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/send-reset-password`,data,{withCredentials: true})
      toast.success("Giriş uğurludur!");
      router.push("/login/recover");
    } catch (error) {
      errorFunc(error)
    } finally {
      setIsLoading(false);
    }
  };

  return { register, handleSubmit, errors, onSubmit, isLoading };
};

export default useForgot;
