// import React from 'react'
// import Title from './Title'
// import { assets } from '../assets/assets'
// import {motion} from "motion/react"

// const Testimonial = () => {

//     const testimonial = [
//         {
//             id: 1,
//             name: 'Emma Rodriguez',
//             address: 'Barcelona, Spain',
//             image: assets.testimonial_image_1,
//             rating: 5,
//             review: `"I've rented cars from various companies, but the experience with CarRental was exceptional."`
//         },
//         {
//             id: 2,
//             name: 'John Smith',
//             address: 'New York, USA',
//             image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
//             rating: 5,
//             review: `"CarRental made my trip so much easier. The car was delivered right to my door, and the customer service was fantastic!"`
//         },
//         {
//             id: 3,
//             name: 'Ava Johnson',
//             address: 'Sydney, Australia',
//             image: assets.testimonial_image_2,
//             rating: 5,
//             review: `"I highly recommend CarRental! Their fleet is amazing, and I always feel like I'm getting the best deal with excellent service."`
//         }
//     ]

//   return (
//     <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">

//         <Title title='What Our Customers Say' subTitle='Discover why discerning travelers choose StayVenture for their luxury accommodations around the world.' />

//         <div className='flex flex-wrap items-center justify-center gap-20 sm:gap-16 lg:gap-8 mt-36'>
//             {testimonial.map((user, index) => (
//             <motion.div initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6, delay: index * 0.4, ease: "easeOut"}} viewport={{once: true, amount: 0.3}} key={user.id} className="hover:-translate-y-2 transition duration-200 text-sm w-90 border border-gray-200 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5">
//                 <div className="flex flex-col items-center px-5 py-4 relative">
//                     <img className="h-24 w-24 absolute -top-14 rounded-full" src={user.image} alt="userImage1" />
//                     <div className="pt-8 text-center">
//                         <h1 className="text-lg font-medium text-gray-800">{user.name}</h1>
//                         <p className="text-gray-800/80">{user.address}</p>
//                     </div>
//                 </div>
//                 <p className="text-gray-500 px-6 text-center">{user.review}</p>
//                 <div className="flex justify-center pt-4">
//                     <div className="flex gap-0.5">
//                         {[...Array(user.rating)].map((_, i) => (
//                             <svg
//                             key={i}
//                             width="18"
//                             height="18"
//                             viewBox="0 0 22 20"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                             >
//                             <path
//                                 d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z"
//                                 fill="#2563EB"
//                             />
//                             </svg>
//                         ))}
//                     </div>
//                 </div>
//             </motion.div>
//             ))}
//         </div>

//     </div>
//   )
// }

// export default Testimonial




import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'
import { motion } from "motion/react"

const Testimonial = () => {

    const testimonial = [
        {
            id: 1,
            name: 'Tanmay Karmakar',
            address: 'Kolkata, India',
            image: assets.testimonial_image_1,
            rating: 5,
            review: `"The car rental experience was amazing! The car was clean, affordable, and delivered on time. Highly recommended!"`
        },
        {
            id: 2,
            name: 'Katrina Kaif',
            address: 'Delhi, India',
            image: assets.testimonial_image_3,
            rating: 5,
            review: `"Booking a car was super easy, and the customer service was excellent. It made our family trip comfortable and stress-free!"`
        },
        {
            id: 3,
            name: 'Salman Khan',
            address: 'Mumbai, India',
            image: assets.testimonial_image_2,
            rating: 5,
            review: `"Affordable prices, great cars, and a hassle-free booking process. I'll definitely choose CarRental again for my next trip!"`
        }
    ];

    return (
        <div className="bg-[#f8f8f6] px-5 py-20 sm:px-8 md:px-16 md:py-24 lg:px-24 xl:px-32">

            {/* Section heading */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="mx-auto max-w-3xl text-center"
            >
                <Title
                    title="What Our Customers Say"
                    subTitle="Discover why discerning travelers choose CarRental for memorable journeys and exceptional driving experiences."
                />
            </motion.div>

            {/* Testimonial cards */}
            <div className="mx-auto mt-16 grid w-full max-w-6xl grid-cols-1 items-stretch gap-6 sm:mt-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">

                {testimonial.map((user, index) => (
                    <motion.div
                        initial={{ y: 35, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{
                            duration: 0.6,
                            delay: index * 0.15,
                            ease: "easeOut"
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        key={user.id}
                        className="group flex h-full flex-col rounded-2xl border border-[#e9e8e4] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d7d5ce] hover:shadow-[0_18px_40px_rgba(0,0,0,0.06)] sm:p-7"
                    >

                        {/* Quote mark */}
                        <div className="mb-5 flex items-center justify-between">
                            <span className="font-serif text-5xl leading-none text-[#d5d3cc]">
                                “
                            </span>

                            {/* Star rating */}
                            <div className="flex items-center gap-0.5 rounded-full bg-[#f8f8f6] px-3 py-2">
                                {[...Array(user.rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        width="14"
                                        height="14"
                                        viewBox="0 0 22 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z"
                                            fill="#B08D57"
                                        />
                                    </svg>
                                ))}
                            </div>
                        </div>

                        {/* Review */}
                        <p className="flex-1 text-sm leading-7 text-[#626262] sm:text-[15px]">
                            {user.review}
                        </p>

                        {/* Divider */}
                        <div className="my-6 h-px w-full bg-[#eeede9]" />

                        {/* Customer details */}
                        <div className="flex items-center gap-4">
                            <img
                                className="h-12 w-12 rounded-full border border-[#eeede9] object-cover"
                                src={user.image}
                                alt={user.name}
                            />

                            <div className="min-w-0">
                                <h3 className="truncate text-sm font-semibold text-[#202020]">
                                    {user.name}
                                </h3>

                                <p className="mt-1 text-xs text-gray-400">
                                    {user.address}
                                </p>
                            </div>
                        </div>

                    </motion.div>
                ))}

            </div>

        </div>
    )
}

export default Testimonial
