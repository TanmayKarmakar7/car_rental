// import React, { useEffect, useState } from 'react'
// import Title from '../components/Title'
// import { assets } from '../assets/assets.js'
// import CarCard from '../components/CarCard'
// import { useSearchParams } from 'react-router-dom'
// import { useAppContext } from '../context/AppContext.jsx'
// import toast from 'react-hot-toast'
// import {motion} from "motion/react"

// const Cars = () => {

//   const [searchParams] = useSearchParams()

//   const pickupLocation = searchParams.get("pickupLocation")
//   const pickupDate = searchParams.get("pickupDate")
//   const returnDate = searchParams.get("returnDate")

//   const searchQuery = searchParams.get("search") || ""

//   const {cars, axios} = useAppContext()

//   // const [input, setInput] = useState('')
//   const [input, setInput] = useState(searchQuery)

//   const isSearchData = pickupLocation && pickupDate && returnDate

//   const [filteredCars, setFilteredCars] = useState([])



//   const applyFilter = async () => {
//     if(input === ""){
//       setFilteredCars(cars)
//       return null
//     }

//     const filtered = cars.slice().filter((car) => {
//       return car.brand.toLowerCase().includes(input.toLowerCase()) || car.model.toLowerCase().includes(input.toLowerCase()) || car.category.toLowerCase().includes(input.toLowerCase()) || car.transmission.toLowerCase().includes(input.toLowerCase()) || car.fuel_type.toLowerCase().includes(input.toLowerCase())
//     })

//     setFilteredCars(filtered)
//   }


//   const searchCarAvailability = async () => {

//     const {data} = await axios.post("/api/booking/check-availability", {location: pickupLocation, pickupDate, returnDate})

//     if(data.success){
//       setFilteredCars(data.availableCars)

//       if(data.availableCars.length === 0){
//         toast("No cars available")
//       }

//       return null
//     }
//   }

//   useEffect(() => {
//     isSearchData && searchCarAvailability()
//   }, [])

//   useEffect(() => {
//     cars.length > 0 && !isSearchData && applyFilter()
//   }, [input, cars])

//   useEffect(() => {
//     setInput(searchQuery)
//   }, [searchQuery])

//   return (
//     <div>

//       <motion.div initial={{y: 30, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6, ease: "easeOut"}} className='flex flex-col items-center py-20 bg-light max-md:px-4'>

//         <Title title='Available Cars' subTitle='Browse our selection of premium vehicles available for your next adventure' />

//         <motion.div initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.5, delay: 0.3}} className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
//           <img src={assets.search_icon} alt="search" className='w-4.5 h-4.5 mr-2' />

//           <input onChange={(e) => setInput(e.target.value)} value={input} type="text" placeholder='Search by make, model or features' className='w-full h-full outline-none p-2 text-gray-500 placeholder:text-gray-400' />

//           <img src={assets.filter_icon} alt="filter" className='w-4.5 h-4.5 ml-2' />
//         </motion.div>
//       </motion.div>

//       <motion.div initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration: 0.5, delay: 0.6}} className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
//         <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>Showing {filteredCars.length} Cars</p>
//         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
//           {filteredCars.map((car, index) => (
//             <motion.div initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.4, delay: index * 0.1}} key={index}>
//               <CarCard car={car} />
//             </motion.div>
//           ))}
//         </div>

//       </motion.div>

//     </div>
//   )
// }

// export default Cars



import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets.js'
import CarCard from '../components/CarCard'
import { useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'
import toast from 'react-hot-toast'
import { motion } from "motion/react"

const Cars = () => {

    const [searchParams] = useSearchParams()

    const pickupLocation = searchParams.get("pickupLocation")
    const pickupDate = searchParams.get("pickupDate")
    const returnDate = searchParams.get("returnDate")

    const searchQuery = searchParams.get("search") || ""

    const { cars, axios } = useAppContext()

    const [input, setInput] = useState(searchQuery)
    const isSearchData = pickupLocation && pickupDate && returnDate

    const [filteredCars, setFilteredCars] = useState([])

    const applyFilter = async () => {
        if (input === "") {
            setFilteredCars(cars)
            return null
        }

        const filtered = cars.slice().filter((car) => {
            return (
                car.brand.toLowerCase().includes(input.toLowerCase()) ||
                car.model.toLowerCase().includes(input.toLowerCase()) ||
                car.category.toLowerCase().includes(input.toLowerCase()) ||
                car.transmission.toLowerCase().includes(input.toLowerCase()) ||
                car.fuel_type.toLowerCase().includes(input.toLowerCase())
            )
        })

        setFilteredCars(filtered)
    }

    const searchCarAvailability = async () => {
        const { data } = await axios.post("/api/booking/check-availability", {
            location: pickupLocation,
            pickupDate,
            returnDate
        })

        if (data.success) {
            setFilteredCars(data.availableCars)

            if (data.availableCars.length === 0) {
                toast("No cars available")
            }

            return null
        }
    }

    useEffect(() => {
        isSearchData && searchCarAvailability()
    }, [])

    useEffect(() => {
        cars.length > 0 && !isSearchData && applyFilter()
    }, [input, cars])

    useEffect(() => {
        setInput(searchQuery)
    }, [searchQuery])

    return (
        <div className="min-h-screen bg-white">

            {/* Page Header */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-[#f8f8f6] px-5 py-16 sm:px-8 sm:py-20 md:px-16 lg:px-24 xl:px-32"
            >
                <div className="mx-auto flex max-w-7xl flex-col items-center text-center">

                    <Title
                        title="Available Cars"
                        subTitle="Browse our selection of premium vehicles available for your next adventure"
                    />

                    {/* Search Bar */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-8 flex h-13 w-full max-w-xl items-center gap-3 rounded-full border border-gray-200 bg-white px-5 shadow-sm transition-all duration-300 focus-within:border-gray-400 focus-within:shadow-md"
                    >
                        <img
                            src={assets.search_icon}
                            alt="Search"
                            className="h-4 w-4 shrink-0 opacity-50"
                        />

                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            type="text"
                            placeholder="Search by make, model or features"
                            aria-label="Search cars by make, model or features"
                            className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                        />

                        <img
                            src={assets.filter_icon}
                            alt=""
                            className="h-4 w-4 shrink-0 opacity-40"
                        />
                    </motion.div>

                </div>
            </motion.div>

            {/* Cars Listing */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="px-5 py-15 sm:px-8 md:px-16 md:py-20 lg:px-24 xl:px-32"
            >
                <div className="mx-auto max-w-7xl xl:px-12">

                    {/* Results Header */}
                    <div className="flex flex-col gap-2 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                                Your Selection
                            </p>

                            <h2 className="mt-2 text-xl font-medium tracking-tight text-gray-900 sm:text-2xl">
                                Explore our collection
                            </h2>
                        </div>

                        <p className="text-sm text-gray-500">
                            Showing{" "}
                            <span className="font-semibold text-gray-900">
                                {filteredCars.length}
                            </span>{" "}
                            {filteredCars.length === 1 ? "car" : "cars"}
                        </p>
                    </div>

                    {/* Car Grid */}
                    {filteredCars.length > 0 ? (
                        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                            {filteredCars.map((car, index) => (
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: Math.min(index * 0.08, 0.4)
                                    }}
                                    key={car._id || index}
                                >
                                    <CarCard car={car} />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col items-center justify-center py-20 text-center"
                        >
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f8f8f6]">
                                <img
                                    src={assets.search_icon}
                                    alt=""
                                    className="h-6 w-6 opacity-40"
                                />
                            </div>

                            <h3 className="mt-5 text-lg font-medium text-gray-900">
                                No cars found
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                                We couldn't find any vehicles matching your search. Try another make, model, or feature.
                            </p>

                            <button
                                type="button"
                                onClick={() => setInput("")}
                                className="mt-6 rounded-full bg-gray-950 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                            >
                                Clear Search
                            </button>
                        </motion.div>
                    )}

                </div>
            </motion.section>

        </div>
    )
}

export default Cars
