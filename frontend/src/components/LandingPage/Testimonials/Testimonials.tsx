"use client"
import Image from 'next/image';
import React, { useState } from 'react'

interface TertimonialsDict{
   title:string,
   description:string,
   reviews:Array<{
    name:string,
    text:string,
    image:string,
   }>,
   button:string,
   showing :string,
   review:  string,

}

const Testimonials = ({dict}:{dict:TertimonialsDict}) => {
  const [visibleCount, setVisibleCount] = useState(4);
  
  const handleReadMore = () => {
    setVisibleCount(prev => Math.min(prev + 4, dict.reviews.length));
  };

  const visibleReviews = dict.reviews.slice(0, visibleCount);
  const hasMore = visibleCount < dict.reviews.length;

  return (
    <div id='testimonials' className="bg-gradient-to-br from-slate-50 to-blue-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
            {dict.title}
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {dict.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {visibleReviews.map((review, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100"
            >
              <div className="flex items-center mb-6">
                <div className="relative">
                  <Image
                    width={64}
                    height={64}
                    src={review.image} 
                    alt={review.name} 
                    loading='lazy'
                    className="w-16 h-16 rounded-full object-cover border-4 border-blue-100 shadow-md"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-slate-800">
                    {review.name}
                  </h3>
                  <div className="flex text-yellow-400 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <svg className="w-8 h-8 text-blue-200" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M10 8c-3.3 0-6 2.7-6 6v10h8V14h-2c0-2.2 1.8-4 4-4V8zm16 0c-3.3 0-6 2.7-6 6v10h8V14h-2c0-2.2 1.8-4 4-4V8z"/>
                </svg>
              </div>

              <p className="text-slate-700 leading-relaxed text-base sm:text-lg italic">
               { `"${review.text}"`}
              </p>

              <div className="mt-6 pt-4 border-t border-gradient-to-r from-blue-100 to-slate-100">
                <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-slate-400 rounded-full mx-auto"></div>
              </div>
            </div>
          ))}
        </div>

        {hasMore && (
          <div className="text-center mt-12">
            <button
              onClick={handleReadMore}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              <span className="flex items-center">
                {dict.button}
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
            </button>
            
            <div className="mt-4 flex justify-center items-center space-x-2 text-slate-500">
              <span className="text-sm">{dict.showing} {visibleCount}/{dict.reviews.length} {dict.review}</span>
              <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${(visibleCount / dict.reviews.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-100 rounded-full opacity-20 blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-slate-100 rounded-full opacity-20 blur-xl"></div>
      </div>
    </div>
  )

}

export default Testimonials;