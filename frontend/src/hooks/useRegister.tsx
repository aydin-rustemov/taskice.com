"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import {
  RegisterSchema,
  RegisterSchemaType,
} from "@/lib/zodValidation/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api/customApi";
import { useState } from "react";
import useError from "./useError";
const useRegister = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchemaType>({ resolver: zodResolver(RegisterSchema) });
  const { errorFunc } = useError();
  const [loading,setLoading] = useState<boolean>()
  const router = useRouter()
  const onSubmit: SubmitHandler<RegisterSchemaType> =async (data) =>{
  try {
    setLoading(true)
    await api.post("/auth/register", data);
    toast.success("Success")
    router.push("/login")
  } catch (error) {
     errorFunc(error)
  }finally{
    setLoading(false)
  }
  }
  return { register, handleSubmit, errors, onSubmit,loading};
};

export default useRegister;
