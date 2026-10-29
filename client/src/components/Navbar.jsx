// import React, { useState } from 'react'
// import { assets, menuLinks } from '../assets/assets.js'
// import {Link, useLocation, useNavigate} from 'react-router-dom'
// import { useAppContext } from '../context/AppContext.jsx'
// import toast from 'react-hot-toast'
// import {motion} from "motion/react"

// const Navbar = () => {

//     const {setShowLogin, user, logout, isOwner, setIsOwner, axios, navigate} = useAppContext() 

//     const location = useLocation()

//     const [open, setOpen] = useState(false)

//     const [search, setSearch] = useState("")


//     const handleSearch = () => {
//         if(!search.trim()) return

//         navigate(`/cars?search=${encodeURIComponent(search)}`)
//     }


//     const changeRole = async () => {
//         try {
//             const {data} = await axios.post("/api/owner/change-role")
            
//             if(data.success) {
//                 setIsOwner(true)
//                 toast.success(data.message)
//             }
//             else {
//                 toast.error(data.message)
//             }
            
//         } catch (error) {
//             toast.success(error.message)
//         }
//     }

//   return (
//     <div className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 transition-all shadow sticky top-0 left-0 right-0 bg-white z-10`}>
//         <Link to='/'>
//             <motion.img initial={{y:-20, opacity: 0}} animate={{y: 0, opacity:1}} transition={{duration: 0.5, delay: 0.3}} whileHover={{scale: 1.05}} src={assets.logo} alt="logo" className='h-8' />
//         </Link>

//         <motion.div initial={{y:-20, opacity: 0}} animate={{y: 0, opacity:1}} transition={{duration: 0.5}} className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}>

//             {menuLinks.map((link, index) => (
//                 <Link key={index} to={link.path}>
//                     {link.name}
//                 </Link>
//             ))}

//             <div className='hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56'>
//                 <input type="text" className='py-1.5 w-full bg-transparent outline-none placeholder-gray-500' placeholder='Search Cars' value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => { if(e.key === "Enter"){
//                     handleSearch()
//                 }}} />
//                 <img src={assets.search_icon} alt="search" onClick={handleSearch} className='cursor-pointer hover:scale-110 active:scale-90' />
//             </div>

//             <div className='flex max-sm:flex-col items-start sm:items-center gap-6'>
//                 <button onClick={() => isOwner ? navigate('/owner') : changeRole()} className='cursor-pointer'>{isOwner ?"Dashboard" : "List Cars"}</button>
//                 <button onClick={() =>{user ? logout() : setShowLogin(true)}} className='cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg'>{user ? "Logout" : "Login"}</button>
//             </div>
//         </motion.div>

//         <button className='sm:hidden cursor-pointer' aria-label='Menu' onClick={() => setOpen(!open)}>
//             <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
//         </button>
//     </div>
//   )
// }

// export default Navbar



import React, { useState } from 'react'
import { assets, menuLinks } from '../assets/assets.js'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'
import toast from 'react-hot-toast'
import { motion } from "motion/react"

const Navbar = () => {

    const { setShowLogin, user, logout, isOwner, setIsOwner, axios, navigate } = useAppContext()

    const location = useLocation()

    const [open, setOpen] = useState(false)
    const [search, setSearch] = useState("")

    const handleSearch = () => {
        if (!search.trim()) return

        navigate(`/cars?search=${encodeURIComponent(search)}`)
        setOpen(false)
    }

    const changeRole = async () => {
        try {
            const { data } = await axios.post("/api/owner/change-role")

            if (data.success) {
                setIsOwner(true)
                toast.success(data.message)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <header className="sticky top-0 left-0 right-0 z-50 border-b border-gray-200/80 bg-white/95 backdrop-blur-md overflow-x-clip">
            <div className="mx-auto flex items-center justify-between px-5 py-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">

                {/* Logo */}
                <Link to="/" onClick={() => setOpen(false)} className="relative z-50 shrink-0">
                    <motion.img
                        initial={{ y: -12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.45 }}
                        whileHover={{ scale: 1.04 }}
                        src={assets.logo}
                        alt="logo"
                        className="h-8 w-auto object-contain sm:h-9"
                    />
                </Link>

                {/* Navigation and actions */}
                <motion.div
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className={`
                        max-sm:fixed max-sm:inset-x-0 max-sm:top-16.25
                        max-sm:h-[calc(100dvh-65px)] max-sm:overflow-y-auto
                        max-sm:border-t max-sm:border-gray-200
                        max-sm:bg-white max-sm:px-6 max-sm:py-8
                        flex flex-col items-start gap-8
                        sm:flex-row sm:items-center sm:gap-7
                        lg:gap-9
                        transition-transform duration-300
                        ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}
                    `}
                >

                    {/* Menu links */}
                    <nav className="flex w-full flex-col gap-6 sm:w-auto sm:flex-row sm:items-center sm:gap-7">
                        {menuLinks.map((link, index) => (
                            <Link
                                key={index}
                                to={link.path}
                                onClick={() => setOpen(false)}
                                className={`relative w-fit text-sm font-medium transition-colors duration-200
                                    ${location.pathname === link.path
                                        ? "text-gray-950"
                                        : "text-gray-500 hover:text-gray-950"
                                    }
                                    after:absolute after:-bottom-2 after:left-0 after:h-px
                                    after:bg-gray-900 after:transition-all after:duration-300
                                    ${location.pathname === link.path
                                        ? "after:w-full"
                                        : "after:w-0 hover:after:w-full"
                                    }
                                `}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Search */}
                    <div className="hidden w-full max-w-52 items-center gap-2 rounded-full border border-gray-200 bg-gray-50/70 px-4 py-2 transition-all duration-200 focus-within:border-gray-400 focus-within:bg-white lg:flex">
                        <input
                            type="text"
                            className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                            placeholder="Search cars..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSearch()
                                }
                            }}
                        />

                        <button
                            type="button"
                            onClick={handleSearch}
                            aria-label="Search cars"
                            className="shrink-0 transition-transform duration-200 hover:scale-110 active:scale-90"
                        >
                            <img
                                src={assets.search_icon}
                                alt=""
                                className="h-4 w-4 opacity-60"
                            />
                        </button>
                    </div>

                    {/* User actions */}
                    <div className="flex w-full flex-col items-start gap-5 border-t border-gray-100 pt-6 sm:w-auto sm:flex-row sm:items-center sm:gap-5 sm:border-0 sm:pt-0">

                        <button
                            type="button"
                            onClick={() => {
                                isOwner ? navigate('/owner') : navigate("/become-owner")
                                setOpen(false)
                            }}
                            className="text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-gray-950"
                        >
                            {isOwner ? "Dashboard" : "List Cars"}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                user ? logout() : setShowLogin(true)
                                setOpen(false)
                            }}
                            className="rounded-full bg-gray-950 px-7 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-gray-800 active:scale-[0.98]"
                        >
                            {user ? "Logout" : "Login"}
                        </button>
                    </div>
                </motion.div>

                {/* Mobile menu toggle */}
                <button
                    type="button"
                    className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition-colors hover:bg-gray-50 sm:hidden"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    <img
                        src={open ? assets.close_icon : assets.menu_icon}
                        alt=""
                        className="h-4 w-4 object-contain"
                    />
                </button>

            </div>
        </header>
    )
}

export default Navbar
