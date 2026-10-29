
import React from 'react'
import { assets } from '../assets/assets.js'
import { motion } from "motion/react"
import { useAppContext } from '../context/AppContext.jsx'
import toast from 'react-hot-toast'

const Banner = () => {

    const { isOwner, setIsOwner, axios, navigate } = useAppContext()

    const changeRole = async () => {
        try {
            const { data } = await axios.post("/api/owner/change-role")

            if (data.success) {
                setIsOwner(true)
                toast.success(data.message)
            }
            else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative mx-5 my-12 flex max-w-6xl flex-col items-center overflow-hidden rounded-3xl bg-[#202020] px-6 pt-10 text-center sm:mx-8 sm:px-10 md:mx-auto md:flex-row md:justify-between md:gap-8 md:px-12 md:pt-0 md:text-left lg:px-16"
        >

            {/* Subtle background accent */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/[0.07] md:right-24 md:top-1/2 md:-translate-y-1/2" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/[0.07] md:right-36 md:top-1/2 md:-translate-y-1/2" />

            {/* Banner content */}
            <div className="relative z-10 max-w-xl py-2 md:py-14 lg:py-16">

                <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gray-400">
                    For car owners
                </p>

                <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Your car.
                    <br className="hidden sm:block" />{" "}
                    <span className="font-normal text-gray-400">
                        Your earning potential.
                    </span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
                    Monetize your vehicle effortlessly by listing it on CarRental.
                    We take care of insurance, driver verification and secure
                    payments — so you can earn passive income, stress-free.
                </p>

                <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#202020] transition-colors duration-300 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#202020]"
                    onClick={() => isOwner ? navigate('/owner/add-car') : changeRole()}
                >
                    List your car

                    <img
                        src={assets.arrow_icon}
                        alt="arrow"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                </motion.button>

            </div>

            {/* Car image */}
            <motion.img
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                src={assets.banner_car_image}
                alt="banner"
                className="relative z-10 mt-8 h-auto max-h-44 w-full max-w-md object-contain sm:max-h-56 md:mt-0 md:max-h-64 md:w-[45%] lg:max-h-72"
            />

        </motion.div>
    )
}

export default Banner
