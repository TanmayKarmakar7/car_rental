// import React, { useEffect } from 'react'
// import Title from './Title'
// import { assets } from '../assets/assets.js'
// import CarCard from './CarCard'
// import { useAppContext } from '../context/AppContext.jsx';
// import {motion} from "motion/react"

// const FeaturedSection = () => {

//     const {cars, navigate} = useAppContext()

//   return (
//     <motion.div initial={{y: 40, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 1, ease: "easeOut"}} className='flex flex-col items-center py-24 px-6 md:px-16 lg:px-24 xl:px-32'>

//         <motion.div initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 1, delay: 0.5}}>
//             <Title title='Featured Vehicles' subTitle="Explore our selection of premium vehicles available for your next adventure." />
//         </motion.div>

//         <motion.div initial={{y: 100, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 1, delay: 0.5}} className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18'>
//             {
//                 cars.slice(0,6).map((car) => (
//                     <motion.div initial={{scale: 0.95, opacity: 0}} whileInView={{scale: 1, opacity:1}} transition={{duration: 0.4, ease: "easeOut"}} key={car._id}>
//                         <CarCard car={car} />
//                     </motion.div>
//                 ))
//             }
//         </motion.div>

//         <motion.button initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.4, delay: 0.6}} onClick={() => {navigate("/cars"); scrollTo(0,0)}} className='flex items-center justify-center gap-2 px-6 py-2 border border-borderColor hover:bg-gray-50 rounded-md mt-18 cursor-pointer'>
//             Explore all cars
//             <img src={assets.arrow_icon} alt="arrow" className='' />
//         </motion.button>
      
//     </motion.div>
//   )
// }

// export default FeaturedSection




import React, { useEffect } from 'react'
import Title from './Title'
import { assets } from '../assets/assets.js'
import CarCard from './CarCard'
import { useAppContext } from '../context/AppContext.jsx';
import { motion } from "motion/react"

const FeaturedSection = () => {

    const { cars, navigate } = useAppContext()

    return (
        <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center bg-[#f8f8f6] px-5 py-20 sm:px-8 md:px-16 md:py-24 lg:px-24 xl:px-32"
        >

            {/* Section heading */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="w-full text-center"
            >
                <Title
                    title="Featured Vehicles"
                    subTitle="Explore our selection of premium vehicles available for your next adventure."
                />
            </motion.div>

            {/* Featured car grid */}
            <motion.div
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-12 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:mt-16 lg:grid-cols-3 lg:gap-8"
            >
                {
                    cars.slice(0, 6).map((car) => (
                        <motion.div
                            initial={{ scale: 0.97, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            key={car._id}
                            className="h-full transition-transform duration-300 hover:-translate-y-1"
                        >
                            <CarCard car={car} />
                        </motion.div>
                    ))
                }
            </motion.div>

            {/* Explore all cars */}
            <motion.button
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                onClick={() => {
                    navigate("/cars");
                    scrollTo(0, 0)
                }}
                className="group mt-12 inline-flex items-center justify-center gap-3 rounded-full border border-[#d8d8d3] bg-transparent px-8 py-3.5 text-sm font-medium text-[#202020] transition-all duration-300 hover:border-[#202020] hover:bg-[#202020] hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 lg:mt-16"
            >
                Explore all cars

                <img
                    src={assets.arrow_icon}
                    alt="arrow"
                    className="h-4 w-4 transition-all duration-300 group-hover:translate-x-1 group-hover:brightness-0 group-hover:invert"
                />
            </motion.button>

        </motion.div>
    )
}

export default FeaturedSection
