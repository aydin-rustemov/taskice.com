"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  BsFillKanbanFill,
  BsGraphUpArrow,
  BsTrophyFill,
  BsStopwatchFill,
  BsArrowRepeat,
} from "react-icons/bs";
import { FaBrain } from "react-icons/fa";
import { FiTarget } from "react-icons/fi";
import { FaBookOpen } from "react-icons/fa6";
import { FaRepeat } from "react-icons/fa6";
import { CiBookmark, CiDumbbell } from "react-icons/ci";
import { SlWallet } from "react-icons/sl";

// Feature item interface
interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

interface FeatureDict {
  title: string;
  description: string;
  cart: FeatureItem[]; // Array<{}> əvəzinə FeatureItem[]
  online: string;
  connected: string;
}

// Icon component tipini düzgün təyin edin
interface IconProps {
  className?: string;
}

const useAnimatedCounter = (target: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(
        startValue + (target - startValue) * easeOutCubic
      );

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target, duration]);

  return { count, elementRef };
};

const Features = ({ dict }: { dict: FeatureDict }) => {
  const userCounter = useAnimatedCounter(5247, 2500);

  // any əvəzinə düzgün tip
  const iconComponents: Record<string, React.ComponentType<IconProps>> = {
    "kanban-square": BsFillKanbanFill,
    "brain-circuit": FaBrain,
    "trending-up": BsGraphUpArrow,
    trophy: BsTrophyFill,
    timer: BsStopwatchFill,
    "refresh-cw": BsArrowRepeat,
    target: FiTarget,
    "book-open": FaBookOpen,
    repeat: FaRepeat,
    book: CiBookmark,
    dumbbell: CiDumbbell,
    wallet: SlWallet,
  };

  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50"
      id="features"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-4">
            {dict.title}
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
            {dict.description}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {dict.cart.map((feature: FeatureItem, index: number) => { // any əvəzinə FeatureItem
            const IconComponent = iconComponents[feature.icon];

            return (
              <div
                key={index}
                className="group relative bg-white/70 backdrop-blur-sm rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-slate-200/50"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-slate-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="mb-6">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {IconComponent && (
                        <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-4 group-hover:text-blue-700 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {feature.description}
                  </p>
                </div>

                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-blue-100/50 to-slate-100/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-slate-100/50 to-blue-100/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div
            ref={userCounter.elementRef}
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-slate-200/50 shadow-xl max-w-md mx-auto transform hover:scale-105 transition-all duration-300"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-500 rounded-full animate-pulse shadow-lg" />
              <span className="text-slate-500 text-sm font-semibold uppercase tracking-widest">
                {dict.online}
              </span>
            </div>

            <div className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-3">
              {userCounter.count.toLocaleString()}+
            </div>

            <p className="text-slate-600 text-lg font-medium">{dict.connected}</p>

            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 rounded-3xl -z-10" />
            <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;