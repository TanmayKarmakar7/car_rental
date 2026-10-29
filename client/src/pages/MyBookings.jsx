// import React, { useEffect, useState } from 'react'
// import Title from '../components/Title'
// import { assets } from '../assets/assets.js'
// import { useAppContext } from '../context/AppContext.jsx'
// import toast from 'react-hot-toast'
// import {motion} from "motion/react"

// const MyBookings = () => {
  
//   const {user, axios, currency} = useAppContext()
  
//   const [bookings, setBookings] = useState([])

//   const fetchMyBookings = async () => {
//     try {
      
//       const {data} = await axios.get("/api/booking/user")

//       if(data.success){
//         setBookings(data.bookings)
//       }
//       else {
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(() => {
//     user && fetchMyBookings()
//   }, [user])

//   return (
//     <motion.div initial={{y: 30, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6}} className='px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl'>
//       <Title title='My Bookings' subTitle='View and manage your all car bookings' align='left' />

//       <div>
//         {bookings.map((booking, index) => (
//           <motion.div initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.4, delay: index * 0.1}} key={booking._id} className='grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-borderColor rounded-lg mt-5 first:mt-12'>
//             {/* car image & info */}
//             <div className='md:col-span-1'>
//               <div className='rounded-md overflow-hidden mb-3'>
//                 <img src={booking.car.image} alt="car" className='w-full h-auto aspect-video object-cover' />
//               </div>

//               <p className='text-lg font-medium mt-2'>{booking.car.brand} {booking.car.model}</p>

//               {/* <p className='text-gray-500 flex items-center gap-2'>
//                 {booking.car.year} 

//                 <div className='h-1 w-1 bg-gray-500 rounded-full'></div>

//                 {booking.car.category} 

//                 <div className='h-1 w-1 bg-gray-500 rounded-full'></div>

//                 {booking.car.location}
//               </p> */}
//               <div className='text-gray-500 flex items-center gap-2 flex-wrap'>
//                 <span>{booking.car.year}</span>

//                 <span className='h-1 w-1 bg-gray-500 rounded-full'></span>

//                 <span>{booking.car.category}</span>

//                 <span className='h-1 w-1 bg-gray-500 rounded-full'></span>

//                 <span>{booking.car.location}</span>
//               </div>

//             </div>

//             {/* booking info */}
//             <div className='md:col-span-2'>
//               <div className='flex items-center gap-2'>
//                 <p className='px-3 py-1.5 bg-light rounded'>Booking #{index+1}</p>
//                 <p className={`capitalize px-3 py-1 text-xs rounded-full ${booking.status === "confirmed" ? "bg-green-400/15 text-green-600" : "bg-red-400/15 text-red-600"}`}>{booking.status}</p>
//               </div>

//               <div className='flex items-start gap-2 mt-3'>
//                 <img src={assets.calendar_icon_colored} alt="calender" className='w-4 h-4 mt-1' />
//                 <div>
//                   <p className='text-gray-500'>Rental Period</p>
//                   <p>{booking.pickupDate.split('T')[0]} To {booking.returnDate.split('T')[0]}</p>
//                 </div>
//               </div>

//               <div className='flex items-start gap-2 mt-3'>
//                 <img src={assets.location_icon_colored} alt="calender" className='w-4 h-4 mt-1' />
//                 <div>
//                   <p className='text-gray-500'>Pick-up Location</p>
//                   <p>{booking.car.location}</p>
//                 </div>
//               </div>
//             </div>

//             {/* price */}
//             <div className='md:col-span-1 flex flex-col justify-between gap-6'>
//               <div className='text-sm text-gray-500 text-right'>
//                 <p>Total Price</p>
//                 <h1 className='text-2xl font-semibold text-primary'>{currency} {booking.price}</h1>
//                 <p>Booked on {booking.createdAt.split('T')[0]}</p>
//               </div>

//             </div>

//           </motion.div>
//         ))}
//       </div>
//     </motion.div>
//   )
// }

// export default MyBookings




import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets.js'
import { useAppContext } from '../context/AppContext.jsx'
import toast from 'react-hot-toast'
import { motion } from "motion/react"

const MyBookings = () => {

    const { user, axios, currency } = useAppContext()

    const [bookings, setBookings] = useState([])

    const fetchMyBookings = async () => {
        try {
            const { data } = await axios.get("/api/booking/user")

            if (data.success) {
                setBookings(data.bookings)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => {
        user && fetchMyBookings()
    }, [user])

    return (
        <motion.div
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-white px-5 pb-16 pt-10 sm:px-8 md:px-16 md:pt-14 lg:px-24 xl:px-32 2xl:px-40"
        >
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <div className="border-b border-gray-200 pb-7">
                    <Title
                        title="My Bookings"
                        subTitle="View and manage your all car bookings"
                        align="left"
                    />
                </div>

                {/* Booking List */}
                <div className="mt-8 space-y-5">
                    {bookings.map((booking, index) => (
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 0.4,
                                delay: Math.min(index * 0.08, 0.4)
                            }}
                            key={booking._id}
                            className="grid grid-cols-1 gap-6 rounded-2xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:border-gray-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-6 md:grid-cols-4 md:gap-7"
                        >

                            {/* Car Image and Information */}
                            <div className="min-w-0 md:col-span-1">
                                <div className="overflow-hidden rounded-xl bg-[#f8f8f6]">
                                    <img
                                        src={booking.car.image}
                                        alt={`${booking.car.brand} ${booking.car.model}`}
                                        className="aspect-4/3 w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                                    />
                                </div>

                                <h2 className="mt-4 text-lg font-semibold tracking-tight text-gray-900">
                                    {booking.car.brand} {booking.car.model}
                                </h2>

                                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
                                    <span>{booking.car.year}</span>
                                    <span className="h-1 w-1 rounded-full bg-gray-300" />
                                    <span>{booking.car.category}</span>
                                    <span className="h-1 w-1 rounded-full bg-gray-300" />
                                    <span>{booking.car.location}</span>
                                </div>
                            </div>

                            {/* Booking Details */}
                            <div className="flex min-w-0 flex-col md:col-span-2">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="rounded-full bg-[#f5f5f2] px-3.5 py-1.5 text-xs font-medium text-gray-600">
                                        Booking #{index + 1}
                                    </span>

                                    <span
                                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium capitalize ${
                                            booking.status === "confirmed"
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "bg-red-50 text-red-600"
                                        }`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${
                                                booking.status === "confirmed"
                                                    ? "bg-emerald-500"
                                                    : "bg-red-500"
                                            }`}
                                        />
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="mt-7 space-y-5">

                                    {/* Rental Period */}
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f8f8f6]">
                                            <img
                                                src={assets.calendar_icon_colored}
                                                alt=""
                                                className="h-4 w-4 object-contain"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-gray-400">
                                                Rental Period
                                            </p>

                                            <p className="mt-1 text-sm font-medium text-gray-800">
                                                {booking.pickupDate.split('T')[0]}
                                                <span className="mx-2 text-gray-300">→</span>
                                                {booking.returnDate.split('T')[0]}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Pick-up Location */}
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f8f8f6]">
                                            <img
                                                src={assets.location_icon_colored}
                                                alt=""
                                                className="h-4 w-4 object-contain"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-gray-400">
                                                Pick-up Location
                                            </p>

                                            <p className="mt-1 text-sm font-medium text-gray-800">
                                                {booking.car.location}
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Price Information */}
                            <div className="flex flex-col justify-between gap-5 border-t border-gray-100 pt-5 md:col-span-1 md:items-end md:border-l md:border-t-0 md:pl-6 md:pt-1 md:text-right">
                                <div className="md:w-full">
                                    <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                                        Total Price
                                    </p>

                                    <p className="mt-2 text-2xl font-semibold tracking-tight text-gray-950">
                                        {currency} {booking.price}
                                    </p>

                                    <p className="mt-2 text-xs text-gray-400">
                                        Booked on {booking.createdAt.split('T')[0]}
                                    </p>
                                </div>
                            </div>

                        </motion.div>
                    ))}
                </div>

                {/* Empty State */}
                {bookings.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="flex flex-col items-center justify-center py-20 text-center"
                    >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f8f8f6]">
                            <img
                                src={assets.car_icon}
                                alt=""
                                className="h-7 w-7 opacity-50"
                            />
                        </div>

                        <h2 className="mt-5 text-xl font-semibold tracking-tight text-gray-900">
                            No bookings yet
                        </h2>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                            Your booked vehicles will appear here when you make a reservation.
                        </p>
                    </motion.div>
                )}

            </div>
        </motion.div>
    )
}

export default MyBookings
