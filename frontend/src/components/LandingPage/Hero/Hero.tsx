"use client"
import useHero from "@/hooks/useHero";
import { useSubsOpen } from "@/store/subsOpen";
import Image from "next/image";
import React from "react";
import {
  FaWindows,
  FaApple,
  FaLinux,
  FaAppStoreIos,
  FaAndroid,
} from "react-icons/fa";
import { FaComputer } from "react-icons/fa6";
import { GiSmartphone } from "react-icons/gi";

interface HeroProperty {
  title: string;
  description: string;
  vebImage: string;
  phoneImage: string;
  alt: string;
}

interface HeroDict {
  slogan: string;
  description: string;
  button: string;
  webView: string;
  phoneView: string;
  properties: HeroProperty[];
}

const Hero = ({ dict }: { dict: HeroDict }) => {
    const {toggleView,handlePropertyClick,activePropertyIndex,isPhoneView} = useHero()
    const {setOpen} = useSubsOpen();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8 lg:py-16">
        {/* Main Content */}
        <div className="text-center mb-12 lg:mb-16 mt-7">
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-slate-800 mb-6 leading-tight">
            {dict.slogan}
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {dict.description}
          </p>

          <button onClick={()=> setOpen(true)} className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            {dict.button}
          </button>
        </div>

        {/* Platform Icons */}
        <div className="flex flex-wrap justify-center items-center gap-6 mb-12 text-slate-600">
          <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
            <FaWindows className="text-blue-600" />
            <span className="text-sm font-medium">Windows</span>
          </div>
          <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
            <FaApple className="text-slate-700" />
            <span className="text-sm font-medium">macOS</span>
          </div>
          <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
            <FaLinux className="text-orange-500" />
            <span className="text-sm font-medium">Linux</span>
          </div>
          <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
            <FaAppStoreIos className="text-blue-500" />
            <span className="text-sm font-medium">iOS</span>
          </div>
          <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
            <FaAndroid className="text-green-500" />
            <span className="text-sm font-medium">Android</span>
          </div>
          <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm">
            <FaComputer className="text-purple-600" />
            <span className="text-sm font-medium">Web</span>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-2 shadow-lg flex">
            <button
              onClick={toggleView}
              className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all duration-300 ${
                !isPhoneView
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md"
                  : "text-slate-600 hover:text-slate-800"
              }`}
            >
              <FaComputer className="text-lg" />
              <span className="font-medium">{dict.webView}</span>
            </button>
            <button
              onClick={toggleView}
              className={`flex items-center gap-3 px-6 py-3 rounded-lg transition-all duration-300 ${
                isPhoneView
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md"
                  : "text-slate-600 hover:text-slate-800"
              }`}
            >
              <GiSmartphone className="text-lg" />
              <span className="font-medium">{dict.phoneView}</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Property Links */}
          <div className="space-y-3">
            {dict.properties.map((prop: HeroProperty, index: number) => (
              <button
                key={index}
                onClick={() => handlePropertyClick(index)}
                className={`w-full text-left p-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] ${
                  activePropertyIndex === index
                    ? "bg-gradient-to-r from-blue-100 to-cyan-100 border-2 border-blue-300 shadow-lg"
                    : "bg-white/70 backdrop-blur-sm hover:bg-white/90 border border-slate-200 shadow-sm hover:shadow-md"
                }`}
              >
                <h4 className="text-xl font-bold text-slate-800 mb-3">
                  {prop.title}
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {prop.description}
                </p>
              </button>
            ))}
          </div>

          <div className="relative">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={
                    isPhoneView
                      ? dict.properties[activePropertyIndex].phoneImage
                      : dict.properties[activePropertyIndex].vebImage
                  }
                  width={isPhoneView ? 300 : 800}
                  height={isPhoneView ? 1000 : 1000}
                  alt={dict.properties[activePropertyIndex].alt}
                  className={`w-full transition-all duration-500 ${
                    isPhoneView
                      ? "max-w-sm mx-auto h-auto max-h-[70vh] object-contain"
                      : "h-auto object-contain"
                  }`}
                  loading="lazy"
                />
              </div>
              
              <div className="flex justify-center mt-4 space-x-2">
                {dict.properties.map((_: HeroProperty, index: number) => (
                  <button
                    key={index}
                    onClick={() => handlePropertyClick(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      activePropertyIndex === index
                        ? "bg-gradient-to-r from-blue-600 to-cyan-600"
                        : "bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;