"use client";
import useSubs from '@/hooks/useSubs';
import React, { useEffect } from 'react'
import { IoMdClose } from "react-icons/io";

interface SubscribtionDict {
    title: string;
    description: string;
    button: string;
    emailPlaceholder: string;
    span: string;
}

const Subscribtion = ({dict}:{dict:SubscribtionDict}) => {
    const {
    open,setOpen,
    email,
    setEmail,
    isHovered,
    setIsHovered,sendEmail} = useSubs();

    useEffect(() => {
        if (open) {
            const originalStyle = window.getComputedStyle(document.body).overflow;
            document.body.style.overflow = 'hidden';
            
            return () => {
                document.body.style.overflow = originalStyle;
            };
        }
    }, [open]);

    const handleClose = () => {
        setOpen(false);
        document.body.style.overflow = 'unset';
    };

        
    return (
        <div className={`${open ? "flex" : "hidden"} fixed inset-0 bg-gradient-to-br from-cyan-50/95 via-blue-50/95 to-slate-100/95 backdrop-blur-xl items-center justify-center z-[9999] animate-in fade-in duration-500`}>
            <div className='relative max-w-lg w-full mx-4 p-8 bg-gradient-to-br from-white via-cyan-50/50 to-blue-50/30 rounded-3xl shadow-2xl border border-cyan-200/50 backdrop-blur-sm transform transition-all duration-300 hover:scale-105'>
                
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-br from-cyan-200 to-blue-300 rounded-full opacity-60 animate-pulse"></div>
                <div className="absolute -top-1 -right-4 w-4 h-4 bg-gradient-to-br from-blue-200 to-cyan-300 rounded-full opacity-40 animate-pulse delay-500"></div>
                <div className="absolute -bottom-3 left-6 w-5 h-5 bg-gradient-to-br from-cyan-100 to-blue-200 rounded-full opacity-50 animate-pulse delay-1000"></div>
                
                <IoMdClose 
                    className='absolute -right-2 -top-2 size-10 p-2 bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-full cursor-pointer hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 hover:scale-110 shadow-lg' 
                    onClick={handleClose}
                />
                
                <div className="text-center mb-8">
                    <h1 className='text-4xl font-bold bg-gradient-to-r from-cyan-600 via-blue-700 to-slate-800 bg-clip-text text-transparent mb-2 animate-in slide-in-from-top duration-700'>
                        TACKICE
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full mb-4"></div>
                    <h2 className='text-2xl font-semibold text-slate-700 mb-2'>{dict.title}</h2>
                    <p className='text-slate-600 leading-relaxed'>
                       {dict.description}
                    </p>
                </div>

                <div className='space-y-6'>
                    <div className="relative">
                        <input
                            type='email'
                            placeholder={dict.emailPlaceholder}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='w-full p-4 pl-6 border-2 border-cyan-200/60 rounded-2xl focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100/50 transition-all duration-300 bg-white/80 backdrop-blur-sm text-slate-700 placeholder-slate-400'
                            required
                        />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-100/20 to-blue-100/20 pointer-events-none"></div>
                    </div>
                    
                    <button
                        onClick={sendEmail}
                        className='w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-slate-700 text-white py-4 px-8 rounded-2xl font-semibold text-lg hover:from-cyan-600 hover:via-blue-700 hover:to-slate-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg relative overflow-hidden'
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <span className="relative z-10">❄️ {dict.button}</span>
                        <div className={`absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 transition-transform duration-500 ${isHovered ? 'translate-x-full' : '-translate-x-full'}`}></div>
                    </button>
                </div>

                <div className="mt-8 text-center">
                    <div className="flex justify-center space-x-2 text-cyan-400 text-xl opacity-60">
                        <span className="animate-pulse">❄️</span>
                        <span className="animate-pulse delay-300">🧊</span>
                        <span className="animate-pulse delay-600">❄️</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">{dict.span}</p>
                </div>
            </div>
        </div>
    )
}

export default Subscribtion