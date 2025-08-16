"use client";
import React from "react";
import CustomInput from "../../ui/CustomInput";
import useRegister from "@/hooks/useRegister";
import { RegisterSchemaType } from "@/lib/zodValidation/validation";
import Google from "@/components/ui/Google";
import Link from "next/link";
interface RegisterDict {
  register: Array<{
    id: keyof RegisterSchemaType;
    type: string;
    placeholder: string;
    text: string;
    name: keyof RegisterSchemaType;
    error: string;
  }>;
  registerButton: string;
  registerWithEmail: string;
  or: string;
  dontaccount: string;
  loginButton: string;
}

const Register = ({ dict }: { dict: RegisterDict }) => {
  const { register, handleSubmit, errors, onSubmit, loading } = useRegister();

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg ">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Taskice
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Create your Taskice account
          </p>
        </div>

        <Google />

        <div className="relative my-8 flex items-center">
          <div className="flex-grow border-t border-slate-300"></div>
          <span className="mx-4 flex-shrink text-xs font-medium text-slate-400">
            {dict.or.toUpperCase()}
          </span>
          <div className="flex-grow border-t border-slate-300"></div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          {dict.register.map((prop, index) => (
            <CustomInput<RegisterSchemaType>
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
            disabled={loading}
            className={`${loading ? "cursor-not-allowed" : "cursor-pointer"} px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 transform`}
            type="submit"
          >
            {dict.registerButton}
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-600">
            {dict.dontaccount}
            <Link
              href="/login"
              className="ml-1 text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              {dict.loginButton}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Register;
