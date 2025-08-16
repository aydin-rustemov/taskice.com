"use client";
import React from "react";
import useForgot from "@/hooks/useForgot";
import CustomInput from "@/components/ui/CustomInput";
import { ForgotScemaType } from "@/lib/zodValidation/validation";

interface ForgotDict {
  forgot: Array<{
    id: keyof ForgotScemaType;
    type: string;
    placeholder: string;
    text: string;
    name: keyof ForgotScemaType;
    error: string;
  }>;
  forgotButton: string;
}
const ForgotPassword = ({ dict }: { dict: ForgotDict }) => {
  const { register, handleSubmit, errors, onSubmit, isLoading } = useForgot();

  return (
    <div className="bg-slate-50 flex flex-col h-screen items-center justify-center gap-4">
      <div className=" w-full max-w-md bg-white p-8 rounded-xl gap-4 shadow-lg">
        <p className="text-3xl font-bold tracking-tight text-slate-800 text-center">
          Forgot password
        </p>

        <form onSubmit={handleSubmit(onSubmit)} >
          {dict.forgot.map((prop, index) => (
            <CustomInput<ForgotScemaType>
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
         
          <button
            disabled={isLoading}
            className={
              isLoading
                ? "cursor-not-allowed  w-full px-6 py-2.5 bg-gradient-to-r from-blue-400 to-cyan-400 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform"
                : "w-full px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform"
            }
            type="submit"
          >
            {dict.forgotButton}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
