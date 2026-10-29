// import React, { useState } from 'react'
// import { assets, cityList } from '../assets/assets.js'
// import { useAppContext } from '../context/AppContext.jsx'
// import {motion} from "motion/react"

// const Hero = () => {

//     const [pickupLocation, setPickupLocation] = useState('')

//     const {pickupDate, setPickupDate, returnDate, setReturnDate, navigate} = useAppContext()

//     const handleSearch = (e) => {
//         e.preventDefault()

//         navigate("/cars?pickupLocation=" + pickupLocation + "&pickupDate=" + pickupDate + "&returnDate=" + returnDate)
//     }

//   return (
//     <div className='h-screen flex flex-col items-center justify-center gap-14 text-center'>

//       <motion.h1 initial={{y:-20, opacity: 0}} animate={{y: 0, opacity:1}} transition={{duration: 0.8, delay: 0.2}} className='text-4xl md:text-5xl font-bold'><span className='text-primary'>Luxury Cars</span> on Rent</motion.h1>

//       <motion.form initial={{scale: 0.95, opacity: 0, y: 50}} animate={{scale: 1, opacity:1, y: 0}} transition={{duration: 0.8, delay: 0.4}} onSubmit={handleSearch} className='flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'>

//         <div className='flex flex-col md:flex-row items-start md:items-center gap-10 md:ml-8 '>
//             <div className='flex flex-col items-start gap-2'>
//                 <select required value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)}>
//                     <option value="">Pickup Location</option>
//                     {cityList.map((city) => (
//                         <option key={city} value={city}>{city}</option>
//                     ))}
//                 </select>
//                 <p className='px-1 text-sm text-gray-500'>{pickupLocation ? pickupLocation : 'Please select location'}</p>
//             </div>

//             <div className='flex flex-col items-start gap-2'>
//                 <label htmlFor="pickup-date">Pick-up Date</label>
//                 <input value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} type="date" id='pickup-date' min={new Date().toISOString().split('T')[0]} className='text-sm text-gray-500' required />
//             </div>

//             <div className='flex flex-col items-start gap-2'>
//                 <label htmlFor="return-date">Return Date</label>
//                 <input value={returnDate} onChange={(e) => setReturnDate(e.target.value)} type="date" id='return-date' className='text-sm text-gray-500' required />
//             </div>
//         </div>

//             <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className='flex items-center justify-center gap-1 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer'>
//                 <img src={assets.search_icon} alt="search" className='brightness-300' />
//                 Search
//             </motion.button>
//       </motion.form>

//       <motion.img initial={{y: 100, opacity: 0}} animate={{y: 0, opacity:1}} transition={{duration: 0.8, delay: 0.6}} src={assets.main_car} alt="car" className='max-h-74' />
//     </div>
//   )
// }

// export default Hero



import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets.js'
import { useAppContext } from '../context/AppContext.jsx'
import { motion } from "motion/react"

const Hero = () => {

    const [pickupLocation, setPickupLocation] = useState('')

    const {
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate,
        navigate
    } = useAppContext()

    const handleSearch = (e) => {
        e.preventDefault()

        navigate("/cars?pickupLocation=" + pickupLocation + "&pickupDate=" + pickupDate + "&returnDate=" + returnDate)
    }

    return (
        <div className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#f8f8f6] px-5 pb-8 pt-28 text-center sm:px-8 md:pt-32">

            {/* Heading */}
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10 mt-5"
            >
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-gray-500 sm:text-sm">
                    The art of driving
                </p>

                <h1 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#191919] sm:text-5xl md:text-6xl lg:text-7xl">
                    Luxury cars.
                    <br className="sm:hidden" />{" "}
                    <span className="font-normal text-gray-400 hover:text-[#B8914C] transition-colors duration-500">
                        Exceptional journeys.
                    </span>
                </h1>

                <div className="mx-auto mt-7 h-px w-16 bg-gray-300" />
            </motion.div>

            {/* Car image */}
            <motion.div
                initial={{ y: 45, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative z-0 mt-8 flex w-full max-w-6xl items-center justify-center sm:mt-10 md:mt-12"
            >
                <img
                    src={assets.main_car}
                    alt="car"
                    className="h-auto max-h-56 w-full object-contain sm:max-h-72 md:max-h-96 lg:max-h-105"
                />
            </motion.div>

            {/* Booking form */}
            <motion.form
                initial={{ scale: 0.97, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                onSubmit={handleSearch}
                className="relative z-10 -mt-1 grid w-full max-w-5xl grid-cols-1 items-center gap-5 rounded-2xl border border-gray-200/80 bg-white p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.04)] sm:p-7 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_auto] lg:gap-0 lg:rounded-full lg:p-3"
            >

                {/* Pickup location */}
                <div className="flex min-w-0 flex-col gap-2 px-2 py-1 lg:px-6">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Pick-up location
                    </label>

                    <select
                        required
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#202020] outline-none"
                    >
                        <option value="">Choose your location</option>
                        {cityList.map((city) => (
                            <option key={city} value={city}>{city}</option>
                        ))}
                    </select>

                    <p className="text-xs text-gray-400">
                        {pickupLocation ? pickupLocation : 'Select a city'}
                    </p>
                </div>

                {/* Pickup date */}
                <div className="flex min-w-0 flex-col gap-2 border-gray-200 px-2 py-1 lg:border-l lg:px-6">
                    <label
                        htmlFor="pickup-date"
                        className="text-xs font-semibold uppercase tracking-wider text-gray-500"
                    >
                        Pick-up date
                    </label>

                    <input
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        type="date"
                        id="pickup-date"
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full min-w-0 bg-transparent text-sm font-medium text-[#202020] outline-none"
                        required
                    />

                    <p className="text-xs text-gray-400">
                        Start your journey
                    </p>
                </div>

                {/* Return date */}
                <div className="flex min-w-0 flex-col gap-2 border-gray-200 px-2 py-1 lg:border-l lg:px-6">
                    <label
                        htmlFor="return-date"
                        className="text-xs font-semibold uppercase tracking-wider text-gray-500"
                    >
                        Return date
                    </label>

                    <input
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        type="date"
                        id="return-date"
                        className="w-full min-w-0 bg-transparent text-sm font-medium text-[#202020] outline-none"
                        required
                    />

                    <p className="text-xs text-gray-400">
                        Complete your journey
                    </p>
                </div>

                {/* Search button */}
                <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#191919] px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#393939] focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 lg:rounded-full"
                >
                    <img
                        src={assets.search_icon}
                        alt="search"
                        className="h-4 w-4 brightness-0 invert"
                    />
                    Search cars
                </motion.button>

            </motion.form>

            {/* Minimal footer detail */}
            <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.25em] text-gray-400 sm:text-xs">
                Find your drive · Make it memorable
            </p>

        </div>
    )
}

export default Hero
