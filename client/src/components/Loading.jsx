// import React from 'react'

// const Loading = () => {
//   return (
//     <div className="flex items-center justify-center h-screen">
//       <div className="w-16 h-16 rounded-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin p-1">
//         <div className="w-full h-full bg-white rounded-full"></div>
//       </div>
//     </div>
//   )
// }

// export default Loading




import React from 'react';

const Loading = () => {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8f8f6]">
            {/* Spinner */}
            <div className="relative flex h-14 w-14 items-center justify-center">
                <div className="absolute inset-0 rounded-full border-[3px] border-gray-200" />

                <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-gray-900" />
            </div>

            {/* Loading Text */}
            <p className="mt-6 text-sm font-medium tracking-wide text-gray-800">
                Preparing your experience
            </p>

            <p className="mt-2 text-xs text-gray-400">
                Please wait a moment...
            </p>
        </div>
    );
};

export default Loading;
