// import React, { useEffect, useState } from 'react'
// import { assets } from '../../assets/assets.js'
// import Title from '../../components/Owner/Title.jsx'
// import { useAppContext } from '../../context/AppContext.jsx'
// import toast from 'react-hot-toast'

// const Dashboard = () => {

//   const {axios, isOwner, currency} = useAppContext()

//   const [data, setData] = useState({
//     totalCars: 0,
//     totalBookings: 0,
//     pendingBookings: 0,
//     completeBookings: 0,
//     recentBookings: [],
//     monthlyRevenue: 0,
//   })

//   const dashboardCards = [
//     {title: "Total Cars", value: data.totalCars, icon: assets.carIconColored},
//     {title: "Total Bookings", value: data.totalBookings, icon: assets.listIconColored},
//     {title: "Pending", value: data.pendingBookings, icon: assets.cautionIconColored},
//     {title: "Confirmed", value: data.completedBookings, icon: assets.listIconColored},
//   ]


//   const fetchDashboardData = async () => {
//     try {
//       const {data} = await axios.get("/api/owner/dashboard")

//       if(data.success){
//         setData(data.dashboardData)
//       }
//       else {
//         toast.error(data.message)
//       }
      
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(() => {
//     if(isOwner){
//       fetchDashboardData()
//     }
//   }, [isOwner])

//   return (
//     <div className='px-4 pt-10 md:px-10 flex-1'>
//       <Title title='Admin Dashboard' subTitle='Monitor overall platform performance including total cars, bookings, revenue, and recent activities' />

//       <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-3xl'>
//         {dashboardCards.map((card, index) => (
//           <div key={index} className='flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor'>
//             <div>
//               <h1 className='text-xs text-gray-500'>{card.title}</h1>
//               <p className='text-lg font-semibold'>{card.value}</p>
//             </div>
//             <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary/10'>
//               <img src={card.icon} alt="icon" className='h-4 w-4' />
//             </div>

//           </div>
//         ))}
//       </div>

//       <div className='flex flex-wrap items-start gap-6 mb-8 w-full'>
//         {/* recent bookings */}
//         <div className='p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full'>
//           <h1 className='text-lg font-medium'>Recent Bookings</h1>
//           <p className='text-gray-500'>Latest customer bookings</p>
          
//           {data.recentBookings.map((booking, index) => (
//             <div key={index} className='mt-4 flex items-center justify-between'>
//               <div className='flex items-center gap-2'>
//                 <div className='hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary/10'>
//                   <img src={assets.listIconColored} alt="icon" className='h-5 w-5' />
//                 </div>
//                 <div>
//                   <p>{booking.car.brand} {booking.car.model}</p>
//                   <p className='text-sm text-gray-500'>{booking.createdAt.split('T')[0]}</p>
//                 </div>
//               </div>

//               <div className='flex items-center gap-2 font-medium'>
//                 <p className='text-sm text-gray-500'>{currency} {booking.price}</p>
//                 <p className={`${booking.status == "confirmed" ? "bg-green-100 text-green-500" : "bg-red-100 text-red-400"} capitalize px-3 py-1 border border-borderColor rounded-full text-xs`}>{booking.status}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//         {/* monthly revenue */}
//         <div className='p-4 md:p-6 mb-6 border border-borderColor rounded-md w-full md:max-w-xs'>
//           <h1 className='text-lg font-medium'>Monthly Revenue</h1>
//           <p className='text-gray-500'>Revenue for current month</p>
//           <p className='text-3xl mt-6 font-semibold text-primary'>{currency} {data.monthlyRevenue}</p>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Dashboard



import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets.js'
import Title from '../../components/Owner/Title.jsx'
import { useAppContext } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'

const Dashboard = () => {

    const { axios, isOwner, currency } = useAppContext()

    const [data, setData] = useState({
        totalCars: 0,
        totalBookings: 0,
        pendingBookings: 0,
        completeBookings: 0,
        recentBookings: [],
        monthlyRevenue: 0,
    })

    const dashboardCards = [
        {
            title: "Total Cars",
            value: data.totalCars,
            icon: assets.carIconColored
        },
        {
            title: "Total Bookings",
            value: data.totalBookings,
            icon: assets.listIconColored
        },
        {
            title: "Pending",
            value: data.pendingBookings,
            icon: assets.cautionIconColored
        },
        {
            title: "Confirmed",
            value: data.completedBookings,
            icon: assets.listIconColored
        },
    ]

    const fetchDashboardData = async () => {
        try {
            const { data } = await axios.get("/api/owner/dashboard")

            if (data.success) {
                setData(data.dashboardData)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => {
        if (isOwner) {
            fetchDashboardData()
        }
    }, [isOwner])

    return (
        <div className="min-h-screen flex-1 bg-[#fafaf9] px-4 pb-12 pt-8 sm:px-6 md:px-10 md:pt-10">

            <div className="mx-auto max-w-7xl">

                {/* Dashboard Heading */}
                <div className="mb-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                        Overview
                    </p>

                    <Title
                        title="Admin Dashboard"
                        subTitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities"
                    />
                </div>

                {/* Statistics Cards */}
                <div className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {dashboardCards.map((card, index) => (
                        <div
                            key={index}
                            className="group flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_8px_25px_rgba(0,0,0,0.04)] sm:p-6"
                        >
                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    {card.title}
                                </p>

                                <p className="mt-3 text-3xl font-semibold tracking-tight text-gray-950">
                                    {card.value ?? 0}
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5f5f1] transition-colors duration-300 group-hover:bg-[#eeeee8]">
                                <img
                                    src={card.icon}
                                    alt=""
                                    className="h-5 w-5 object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Dashboard Content */}
                <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">

                    {/* Recent Bookings */}
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white xl:col-span-2">

                        <div className="border-b border-gray-100 px-5 py-5 sm:px-6">
                            <h2 className="text-lg font-semibold tracking-tight text-gray-900">
                                Recent Bookings
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Latest customer bookings
                            </p>
                        </div>

                        <div className="divide-y divide-gray-100 px-5 sm:px-6">
                            {data.recentBookings.map((booking, index) => (
                                <div
                                    key={booking._id || index}
                                    className="flex flex-col gap-4 py-5 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between"
                                >

                                    {/* Car and Date */}
                                    <div className="flex min-w-0 items-center gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f5f5f1]">
                                            <img
                                                src={assets.listIconColored}
                                                alt=""
                                                className="h-5 w-5 object-contain"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-gray-900">
                                                {booking.car.brand} {booking.car.model}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400">
                                                {booking.createdAt.split('T')[0]}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Price and Status */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 pl-0 sm:justify-end sm:pl-4">
                                        <p className="text-sm font-semibold text-gray-800">
                                            {currency} {booking.price}
                                        </p>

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

                                </div>
                            ))}

                            {data.recentBookings.length === 0 && (
                                <div className="py-12 text-center">
                                    <p className="text-sm font-medium text-gray-700">
                                        No recent bookings
                                    </p>

                                    <p className="mt-1 text-sm text-gray-400">
                                        New customer bookings will appear here.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Monthly Revenue */}
                    <div className="relative overflow-hidden rounded-2xl bg-gray-950 p-6 text-white sm:p-7 xl:min-h-64">
                        <div className="relative z-10">
                            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-400">
                                Financial Overview
                            </p>

                            <h2 className="mt-3 text-xl font-medium tracking-tight">
                                Monthly Revenue
                            </h2>

                            <p className="mt-1 text-sm text-gray-400">
                                Revenue for current month
                            </p>

                            <div className="mt-9 border-t border-white/10 pt-6">
                                <p className="text-sm text-gray-400">
                                    Total revenue
                                </p>

                                <p className="mt-2 wrap-break-words text-3xl font-semibold tracking-tight sm:text-4xl">
                                    {currency} {data.monthlyRevenue}
                                </p>
                            </div>
                        </div>

                        {/* Decorative background element */}
                        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/[0.07]" />
                        <div className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 rounded-full border border-white/[0.07]" />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Dashboard
