// import React from 'react'

// const Title = ({title, subTitle, align}) => {
//   return (
//     <div className={`flex flex-col justify-center items-center text-center ${align === "left" && "md:items-start md:text-left"}`}>
//         <h1 className='font-semibold text-4xl md:text-[40px]'>{title}</h1>
//         <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-156'>{subTitle}</p>
//     </div>
//   )
// }

// export default Title




import React from 'react';

const Title = ({ title, subTitle, align }) => {
    return (
        <div
            className={`flex flex-col justify-center ${
                align === 'left'
                    ? 'items-start text-left'
                    : 'items-center text-center'
            }`}
        >
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl md:text-[42px]">
                {title}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
                {subTitle}
            </p>

            <div
                className={`mt-5 h-0.5 w-12 rounded-full bg-gray-900 ${
                    align === 'left' ? 'self-start' : 'self-center'
                }`}
            />
        </div>
    );
};

export default Title;
