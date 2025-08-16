"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { LoginSchema, LoginScemaType } from "@/lib/zodValidation/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/provider/auth/AuthProvider";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useState } from "react";
import axios from "axios";
import useError from "./useError";

const useLogin = () => {
  const { errorFunc } = useError();
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginScemaType>({ resolver: zodResolver(LoginSchema) });

  const onSubmit: SubmitHandler<LoginScemaType> = async (data) => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/login`,
        data,
        { withCredentials: true }
      );
      const user = response.data;
      login(user);
      toast.success("Giriş uğurludur!");
      router.push("/dashboard");
    } catch (error) {
      errorFunc(error)
    } finally {
      setIsLoading(false);
    }
  };

  return { register, handleSubmit, errors, onSubmit, isLoading };
};

export default useLogin;
