
import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets.js'
import { useAppContext } from '../context/AppContext.jsx'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'

const BecomeOwner = () => {
    const { user, axios, navigate } = useAppContext()

    const [formData, setFormData] = useState({
        fullName: user?.name || '',
        email: user?.email || '',
        contactNumber: '',
        carName: '',
        brand: '',
        year: '',
        city: ''
    })

    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)

            const { data } = await axios.post(
                '/api/owner/request-role',
                formData
            )

            if (data.success) {
                toast.success('Your owner application has been submitted!')
                navigate('/')
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'smooth'
                });
            } else {
                toast.error(data.message || 'Unable to submit application')
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Something went wrong. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const inputClass =
        'w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#202020] outline-none transition placeholder:text-gray-400 focus:border-[#B8914C] focus:ring-1 focus:ring-[#B8914C]/30'

    const labelClass =
        'mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500'


    return (
        <div className="min-h-screen bg-[#f8f8f6] px-5 py-28 sm:px-8">
            <motion.form
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                onSubmit={handleSubmit}
                className="mx-auto w-full max-w-4xl rounded-2xl border border-gray-200/80 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.04)] sm:p-8 md:p-10"
            >
                <div className="mb-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B8914C]">
                        Owner registration
                    </p>
                    <h2 className="text-2xl font-semibold tracking-tight text-[#191919] sm:text-3xl">
                        Become @ Owner To List Your Car
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Enter your personal and vehicle details to apply.
                    </p>
                </div>

                <h3 className="mb-5 border-b border-gray-100 pb-3 text-sm font-semibold uppercase tracking-wider text-gray-700">
                    Personal information
                </h3>

                <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                        <label htmlFor="fullName" className={labelClass}>
                            Full name *
                        </label>
                        <input
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className={labelClass}>
                            Email address *
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className={inputClass}
                            required
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label htmlFor="contactNumber" className={labelClass}>
                            Contact number (optional)
                        </label>
                        <input
                            id="contactNumber"
                            name="contactNumber"
                            type="tel"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            className={inputClass}
                        />
                    </div>
                </div>

                <h3 className="mb-5 border-b border-gray-100 pb-3 text-sm font-semibold uppercase tracking-wider text-gray-700">
                    Vehicle information
                </h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                        <label htmlFor="carName" className={labelClass}>
                            Car name *
                        </label>
                        <input
                            id="carName"
                            name="carName"
                            value={formData.carName}
                            onChange={handleChange}
                            placeholder="e.g. Range Rover Sport"
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="brand" className={labelClass}>
                            Brand *
                        </label>
                        <input
                            id="brand"
                            name="brand"
                            value={formData.brand}
                            onChange={handleChange}
                            placeholder="e.g. Land Rover"
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="year" className={labelClass}>
                            Manufacturing year *
                        </label>
                        <input
                            id="year"
                            name="year"
                            type="number"
                            min="1900"
                            max={new Date().getFullYear() + 1}
                            value={formData.year}
                            onChange={handleChange}
                            placeholder="e.g. 2024"
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="city" className={labelClass}>
                            City *
                        </label>
                        <select
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className={`${inputClass} cursor-pointer`}
                            required
                        >
                            <option value="">Choose your city</option>
                            {cityList.map((city) => (
                                <option key={city} value={city}>
                                    {city}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-100 pt-6">
                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="min-h-12 w-full rounded-full bg-[#191919] px-7 py-3 text-sm font-medium text-white transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                        {loading ? "Submitting..." : "Submit Application"}
                    </motion.button>

                    <p className="mt-4 text-center text-xs text-gray-400">
                        Your application will be reviewed then our team will connect you.
                    </p>
                </div>
            </motion.form>
        </div>
    )

}

export default BecomeOwner
