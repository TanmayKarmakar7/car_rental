// import React, { useEffect, useState } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import { assets } from '../assets/assets.js';
// import Loading from '../components/Loading.jsx';
// import { useAppContext } from '../context/AppContext.jsx';
// import toast from 'react-hot-toast';
// import {motion} from "motion/react"

// const CarDetails = () => {

//   const {id} = useParams();

//   const {cars, axios, navigate, pickupDate, setPickupDate, returnDate, setReturnDate, currency} = useAppContext()

//   const [car, setCar] = useState(null)


//   const handleSubmit = async (e) => {
//     e.preventDefault()

//     try {
//       const {data} = await axios.post("/api/booking/create", {
//         car: id,
//         pickupDate, 
//         returnDate
//       })

//       if(data.success){
//         toast.success(data.message)
//         navigate("/my-bookings")
//       }
//       else {
//         toast.error(data.message)
//       }
      
//     } catch (error) {
//       toast.error(error.message)
//     }
    
//   }


//   useEffect(() => {
//     setCar(cars.find(car => car._id === id))
//   }, [cars, id])

//   return car ? (
//     <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>
//       <button onClick={() => navigate(-1)} className='flex items-center gap-2 mb-6 text-gray-500 cursor-pointer'>
//         <img src={assets.arrow_icon} alt="arrow" className='rotate-180 opacity-65' />
//         Back to all cars
//       </button>

//       <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>
//         {/* Car image and details */}
//         <motion.div initial={{y: 30, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6}} className='lg:col-span-2'>
          
//           <motion.img initial={{scale: 0.98, opacity: 0}} whileInView={{scale: 1, opacity:1}} transition={{duration: 0.5}} src={car.image} alt="car" className='w-full h-auto md:max-h-100 object-cover rounded-xl mb-6 shadow-md' />
//           <motion.div initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration: 0.5, delay: 0.2}} className='space-y-6'>
//             <div>
//               <h1 className='text-3xl font-bold'>{car.brand} {car.model}</h1>
//               <p className='flex items-center gap-1 text-gray-500 text-lg'>{car.category} <div className='w-1 h-1 rounded-full bg-gray-500'></div> {car.year}</p>
//             </div>

//             <hr className='border-borderColor my-6' />

//             <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
//               {[
//                 {
//                   icon: assets.users_icon, 
//                   text: `${car.seating_capacity} Seats`
//                 },
//                 {
//                   icon: assets.fuel_icon, 
//                   text: `${car.fuel_type}`
//                 },
//                 {
//                   icon: assets.car_icon, 
//                   text: `${car.transmission}`
//                 },
//                 {
//                   icon: assets.location_icon, 
//                   text: `${car.location}`
//                 },
//               ].map(({icon, text}) => (
//                 <motion.div initial={{y: 10, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.4}} key={text} className='flex flex-col items-center bg-light p-4 rounded-lg'>
//                   <img src={icon} alt="car" className='h-5 mb-2' />
//                   {text}
//                 </motion.div>
//               ))}
//             </div>

//             {/* description */}
//             <div>
//               <h1 className='text-xl font-medium mb-3'>Description</h1>
//               <p className='text-gray-500'>{car.description}</p>
//             </div>

//             {/* features */}
//             <div>
//               <h1 className='text-xl font-medium mb-3'>Features</h1>
//               <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
//                 {
//                   ["360 Camera", "Bluetooth", "GPS", "Heated Seats", "Rear View Mirror"].map((item) => (
//                     <li key={item} className='flex items-center text-gray-500'>
//                       <img src={assets.check_icon} alt="check" className='h-4 mr-2' />
//                       {item}
//                     </li>
//                   ))
//                 }
//               </ul>
//             </div>

//           </motion.div>
//         </motion.div>

//         {/* Booking form */}
//         <motion.form initial={{y: 30, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6, delay: 0.3}} onSubmit={handleSubmit} className='shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6 text-gray-500'>
//           <p className='flex items-center justify-between text-2xl text-gray-800 font-semibold'>{currency} {car.pricePerDay} <span className='text-base text-gray-400 font-normal'>per day</span></p>

//           <hr className='border-borderColor my-6' />

//           <div className='flex flex-col gap-2'>
//             <label htmlFor="pickup-date">Pickup Date</label>
//             <input type="date" className='border border-borderColor px-3 py-2 rounded-lg' required id='pickup-date' min={new Date().toISOString().split('T')[0]} value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} />
//           </div>

//           <div className='flex flex-col gap-2'>
//             <label htmlFor="return-date">Return Date</label>
//             <input type="date" className='border border-borderColor px-3 py-2 rounded-lg' required id='return-date' value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
//           </div>

//           <button className='w-full bg-primary hover:bg-primary-dull transition-all py-3 font-medium text-white rounded-xl cursor-pointer'>Book Now</button>

//           <p className='text-center text-sm'>No credit card required to reserve</p>

//         </motion.form>
//       </div>

//     </div>
//   ) : <Loading />
// }

// export default CarDetails




import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets.js'
import Loading from '../components/Loading.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import toast from 'react-hot-toast'
import { motion } from "motion/react"

const CarDetails = () => {

    const { id } = useParams()

    const {
        cars,
        axios,
        navigate,
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate,
        currency
    } = useAppContext()

    const [car, setCar] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const { data } = await axios.post("/api/booking/create", {
                car: id,
                pickupDate,
                returnDate
            })

            if (data.success) {
                toast.success(data.message)
                navigate("/my-bookings")
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => {
        setCar(cars.find(car => car._id === id))
    }, [cars, id])

    return car ? (
        <div className="min-h-screen bg-white px-5 pb-16 pt-8 sm:px-8 md:px-16 md:pt-12 lg:px-24 xl:px-32">

            <div className="mx-auto max-w-7xl">

                {/* Back Button */}
                <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    type="button"
                    onClick={() => navigate(-1)}
                    className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors duration-200 hover:text-gray-950"
                >
                    <img
                        src={assets.arrow_icon}
                        alt=""
                        className="h-4 w-4 rotate-180 opacity-60"
                    />
                    Back to all cars
                </motion.button>

                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-3 lg:gap-12">

                    {/* Car Image and Details */}
                    <motion.div
                        initial={{ y: 25, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="min-w-0 lg:col-span-2"
                    >

                        {/* Main Car Image */}
                        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-[#f8f8f6]">
                            <motion.img
                                initial={{ scale: 0.98, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.6 }}
                                src={car.image}
                                alt={`${car.brand} ${car.model}`}
                                className="h-64 w-full object-cover sm:h-80 md:h-105"
                            />
                        </div>

                        {/* Vehicle Heading */}
                        <div className="mt-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                                {car.category} · {car.year}
                            </p>

                            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
                                {car.brand} {car.model}
                            </h1>
                        </div>

                        <div className="my-8 border-t border-gray-200" />

                        {/* Specifications */}
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                            {[
                                {
                                    icon: assets.users_icon,
                                    label: "Capacity",
                                    text: `${car.seating_capacity} Seats`
                                },
                                {
                                    icon: assets.fuel_icon,
                                    label: "Fuel Type",
                                    text: car.fuel_type
                                },
                                {
                                    icon: assets.car_icon,
                                    label: "Transmission",
                                    text: car.transmission
                                },
                                {
                                    icon: assets.location_icon,
                                    label: "Location",
                                    text: car.location
                                }
                            ].map(({ icon, label, text }, index) => (
                                <motion.div
                                    initial={{ y: 12, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.08
                                    }}
                                    key={label}
                                    className="flex min-w-0 flex-col items-start rounded-xl border border-gray-200 bg-white p-4 transition-colors duration-200 hover:border-gray-300 sm:p-5"
                                >
                                    <img
                                        src={icon}
                                        alt=""
                                        className="mb-5 h-5 w-5 object-contain opacity-70"
                                    />

                                    <p className="text-xs text-gray-400">
                                        {label}
                                    </p>

                                    <p className="mt-1 wrap-break-words text-sm font-medium text-gray-800">
                                        {text}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Description */}
                        <section className="mt-10">
                            <h2 className="text-xl font-semibold tracking-tight text-gray-900">
                                Description
                            </h2>

                            <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-500">
                                {car.description}
                            </p>
                        </section>

                        {/* Features */}
                        <section className="mt-10">
                            <h2 className="text-xl font-semibold tracking-tight text-gray-900">
                                Features
                            </h2>

                            <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {[
                                    "360 Camera",
                                    "Bluetooth",
                                    "GPS",
                                    "Heated Seats",
                                    "Rear View Mirror"
                                ].map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-3 text-sm text-gray-600"
                                    >
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f3f3ef]">
                                            <img
                                                src={assets.check_icon}
                                                alt=""
                                                className="h-3.5 w-3.5"
                                            />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </section>

                    </motion.div>

                    {/* Booking Form */}
                    <motion.form
                        initial={{ y: 25, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        onSubmit={handleSubmit}
                        className="h-max rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_8px_35px_rgba(0,0,0,0.04)] sm:p-7 lg:sticky lg:top-24"
                    >

                        {/* Price */}
                        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-3xl font-semibold tracking-tight text-gray-950">
                            {currency} {car.pricePerDay}

                            <span className="text-sm font-normal tracking-normal text-gray-400">
                                / day
                            </span>
                        </p>

                        <p className="mt-2 text-sm text-gray-500">
                            Choose your dates to reserve this vehicle.
                        </p>

                        <div className="my-6 border-t border-gray-100" />

                        {/* Pickup Date */}
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="pickup-date"
                                className="text-sm font-medium text-gray-700"
                            >
                                Pickup Date
                            </label>

                            <input
                                type="date"
                                required
                                id="pickup-date"
                                min={new Date().toISOString().split('T')[0]}
                                value={pickupDate}
                                onChange={(e) => setPickupDate(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-[#fafaf9] px-3 py-3 text-sm text-gray-700 outline-none transition-colors focus:border-gray-500 focus:bg-white"
                            />
                        </div>

                        {/* Return Date */}
                        <div className="mt-5 flex flex-col gap-2">
                            <label
                                htmlFor="return-date"
                                className="text-sm font-medium text-gray-700"
                            >
                                Return Date
                            </label>

                            <input
                                type="date"
                                required
                                id="return-date"
                                min={pickupDate || new Date().toISOString().split('T')[0]}
                                value={returnDate}
                                onChange={(e) => setReturnDate(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 bg-[#fafaf9] px-3 py-3 text-sm text-gray-700 outline-none transition-colors focus:border-gray-500 focus:bg-white"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="mt-7 w-full rounded-full bg-gray-950 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-gray-800 active:scale-[0.99]"
                        >
                            Book Now
                        </button>

                        <p className="mt-4 text-center text-xs leading-5 text-gray-400">
                            No credit card required to reserve
                        </p>

                    </motion.form>

                </div>
            </div>
        </div>
    ) : (
        <Loading />
    )
}

export default CarDetails
