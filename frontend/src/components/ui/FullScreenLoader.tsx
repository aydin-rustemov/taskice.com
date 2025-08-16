import React from 'react'

const FullScreenLoader = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg shadow-lg transform rotate-12 animate-pulse mr-3">
              <div className="w-full h-full bg-gradient-to-br from-blue-300 to-transparent rounded-lg opacity-60"></div>
            </div>
            
            <h1 className="text-3xl font-bold text-slate-700">
              Task<span className="text-blue-500">ice</span>
            </h1>
          </div>
          
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto"></div>
        </div>

        <div className="w-8 h-8 mx-auto mb-4 relative">
          <div className="absolute inset-0 border-2 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
        </div>

      </div>
    </div>
  )
}

export default FullScreenLoader