// import React from 'react'
// import { assets } from '../../assets/assets.js'
// import { Link } from 'react-router-dom';
// import { useAppContext } from '../../context/AppContext.jsx';

// const NavbarOwner = () => {

//     const {user} = useAppContext();

//   return (
//     <div className='flex items-center justify-between px-6 md:px-10 py-4 text-gray-500 border-b border-borderColor relative transition-all'>
//       <Link to='/'>
//         <img src={assets.logo} alt="logo" className='h-7' />
//       </Link>
//       <p>Welcome, {user?.name || "Owner"}</p>
//     </div>
//   )
// }

// export default NavbarOwner



import React from 'react'
import { assets } from '../../assets/assets.js'
import { Link } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext.jsx'

const NavbarOwner = () => {
  const { user } = useAppContext()

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200/80 bg-white/95 px-4 py-4 backdrop-blur-md transition-all sm:px-6 md:px-10">
      {/* Logo */}
      <Link
        to="/"
        className="inline-flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
      >
        <img
          src={assets.logo}
          alt="Logo"
          className="h-7 w-auto object-contain sm:h-8"
        />
      </Link>

      {/* Welcome message */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="hidden text-right sm:block">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-gray-400">
            Owner Dashboard
          </p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            Welcome back, {user?.name || 'Owner'}
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-[#f8f8f6]">
          <img
            src={user?.image || assets.user}
            alt="Profile"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </header>
  )
}

export default NavbarOwner
