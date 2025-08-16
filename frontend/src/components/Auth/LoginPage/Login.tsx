"use client";
import React from "react";
import useLogin from "@/hooks/useLogin";
import CustomInput from "@/components/ui/CustomInput";
import { LoginScemaType } from "@/lib/zodValidation/validation";
import Google from "@/components/ui/Google";
import Link from "next/link";

interface LoginDict {
  login: Array<{
    id: keyof LoginScemaType;
    type: string;
    placeholder: string;
    text: string;
    name: keyof LoginScemaType;
    error: string;
  }>;
  or:string,
  dontaccount:string
  registerButton:string
  loginButton: string;
}
const Login = ({ dict }: { dict: LoginDict }) => {
  const { register, handleSubmit, errors, onSubmit, isLoading } = useLogin();
  
  return (
    <div className="bg-slate-50 flex flex-col h-screen items-center justify-center">
      <div className=" w-full max-w-md bg-white p-8 rounded-xl gap-4 shadow-lg">
        <p className="text-3xl font-bold tracking-tight text-slate-800 text-center">Welcome back!</p>
        <div className="">
      </div>
        <Google/>
         <div className="relative my-8 flex items-center">
          <div className="flex-grow border-t border-slate-300"></div>
          <span className="mx-4 flex-shrink text-xs font-medium text-slate-400">
            {dict.or.toUpperCase()}
          </span>
          <div className="flex-grow border-t border-slate-300"></div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-[-1rem]">
          {dict.login.map((prop, index) => (
            <CustomInput<LoginScemaType>
              key={prop.id || index}
              id={prop.id}
              type={prop.type}
              placeholder={prop.placeholder}
              text={prop.text}
              name={prop.name}
              register={register}
              error={errors[prop.name]?.message ? prop.error : ""}
            />
          ))}
          <Link href={"/login/forgot"} className="float-right mt-[-0.5rem] p-1 text-sm text-blue-600 hover:text-blue-700 hover:underline font-medium transition-colors">Şifrəni unutdum</Link>
          <button
            disabled = {isLoading}
            className={isLoading ? "cursor-not-allowed  w-full px-6 py-2.5 bg-gradient-to-r from-blue-400 to-cyan-400 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform":"w-full px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform"}
            type="submit"
          >
            {dict.loginButton}
          </button>
        </form>
         <div className="mt-6 text-center">
          <p className="text-sm text-slate-600">
            {dict.dontaccount}
            <Link href="/register" className="ml-1 text-blue-600 hover:text-blue-700 font-medium transition-colors">
              {dict.registerButton}
            </Link>
          </p>
        </div>
      </div>
      
    </div>
  );
};

export default Login;
