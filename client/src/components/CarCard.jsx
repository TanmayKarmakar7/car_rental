// import React from 'react'
// import { assets } from '../assets/assets.js';
// import { useNavigate } from 'react-router-dom';

// const CarCard = ({car}) => {

//     const currency = import.meta.env.VITE_CURRENCY;
//     const navigate = useNavigate()

//   return (
//     <div onClick={() => {navigate(`/car-details/${car._id}`); scrollTo(0,0)}} className='group rounded-xl overflow-hidden shadow-lg hover:translate-y-1 transition-all duration-500 cursor-pointer'>
      
//       <div className='relative h-48 overflow-hidden'>
//         <img src={car.image} alt="Car Image" className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105' />

//         {car.isAvailable && <p className='absolute top-4 left-4 bg-primary/90 text-white text-xs px-2.5 py-1 rounded-full'>Available Now</p>}

//         <div className='absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg'>
//             <span className='font-semibold'>{currency}{car.pricePerDay}</span>
//             <span className='text-sm text-white/80'> / day</span>
//         </div>
//       </div>

//       <div className='p-4 sm:p-5'>
//         <div className='flex justify-between items-start mb-2'>
//             <div>
//                 <h3 className='text-lg font-medium'>{car.brand} {car.model}</h3>
//                 <p className='text-muted-foreground text-sm'>{car.category} • {car.year}</p>
//             </div>
//         </div>

//         <div className='mt-4 grid grid-cols-2 gap-y-2 text-gray-600'>
//             <div className='flex items-center text-sm text-muted-foreground'>
//                 <img src={assets.users_icon} alt="user-icon" className='h-4 mr-2' />
//                 <span>{car.seating_capacity} Seats</span>
//             </div>
            
//             <div className='flex items-center text-sm text-muted-foreground'>
//                 <img src={assets.fuel_icon} alt="fuel-icon" className='h-4 mr-2' />
//                 <span>{car.fuel_type}</span>
//             </div>
            
//             <div className='flex items-center text-sm text-muted-foreground'>
//                 <img src={assets.car_icon} alt="car-icon" className='h-4 mr-2' />
//                 <span>{car.transmission}</span>
//             </div>
            
//             <div className='flex items-center text-sm text-muted-foreground'>
//                 <img src={assets.location_icon} alt="car-icon" className='h-4 mr-2' />
//                 <span>{car.location}</span>
//             </div>
//         </div>
//       </div>

//     </div>
//   )
// }

// export default CarCard




import React from 'react';
import { assets } from '../assets/assets.js';
import { useNavigate } from 'react-router-dom';

const CarCard = ({ car }) => {
    const currency = import.meta.env.VITE_CURRENCY;
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/car-details/${car._id}`);
        scrollTo(0, 0);
    };

    return (
        <div
            onClick={handleClick}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-200/80 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl hover:shadow-black/5"
        >
            {/* Car Image */}
            <div className="relative h-52 overflow-hidden bg-gray-100">
                <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Availability */}
                {car.isAvailable && (
                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-medium text-gray-800 shadow-sm backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Available Now
                    </div>
                )}

                {/* Daily Price */}
                <div className="absolute bottom-4 right-4 rounded-xl bg-white/95 px-4 py-2.5 text-gray-900 shadow-sm backdrop-blur-md">
                    <span className="text-lg font-semibold tracking-tight">
                        {currency}{car.pricePerDay}
                    </span>
                    <span className="ml-1 text-xs text-gray-500">
                        / day
                    </span>
                </div>
            </div>

            {/* Car Details */}
            <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="text-lg font-semibold tracking-tight text-gray-900 transition-colors duration-300 group-hover:text-gray-600">
                            {car.brand} {car.model}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            {car.category}
                            <span className="mx-2 text-gray-300">•</span>
                            {car.year}
                        </p>
                    </div>

                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-all duration-300 group-hover:border-gray-900 group-hover:bg-gray-900 group-hover:text-white">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.6}
                            stroke="currentColor"
                            className="h-4 w-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M7 17 17 7M7 7h10v10"
                            />
                        </svg>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-5 border-t border-gray-100" />

                {/* Specifications */}
                <div className="grid grid-cols-2 gap-x-3 gap-y-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                            <img
                                src={assets.users_icon}
                                alt=""
                                className="h-4 w-4 opacity-70"
                            />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-gray-400">Capacity</p>
                            <p className="mt-0.5 truncate text-sm font-medium text-gray-700">
                                {car.seating_capacity} Seats
                            </p>
                        </div>
                    </div>

                    <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                            <img
                                src={assets.fuel_icon}
                                alt=""
                                className="h-4 w-4 opacity-70"
                            />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-gray-400">Fuel Type</p>
                            <p className="mt-0.5 truncate text-sm font-medium text-gray-700">
                                {car.fuel_type}
                            </p>
                        </div>
                    </div>

                    <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                            <img
                                src={assets.car_icon}
                                alt=""
                                className="h-4 w-4 opacity-70"
                            />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-gray-400">Transmission</p>
                            <p className="mt-0.5 truncate text-sm font-medium text-gray-700">
                                {car.transmission}
                            </p>
                        </div>
                    </div>

                    <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-50">
                            <img
                                src={assets.location_icon}
                                alt=""
                                className="h-4 w-4 opacity-70"
                            />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-gray-400">Location</p>
                            <p className="mt-0.5 truncate text-sm font-medium text-gray-700">
                                {car.location}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarCard;
