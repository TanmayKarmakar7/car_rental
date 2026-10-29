// import React, { use, useState } from 'react'
// import { assets, ownerMenuLinks } from '../../assets/assets.js'
// import { NavLink, useLocation } from 'react-router-dom';
// import { useAppContext } from '../../context/AppContext.jsx';
// import toast from 'react-hot-toast';

// const Sidebar = () => {

//     const {user, axios, fetchUser} = useAppContext();
//     const location = useLocation()
//     const [image, setImage] = useState('')

//     const updateImage = async () => {
//         try {
//           const formData = new FormData()

//           formData.append('image', image)

//           const {data} = await axios.post("/api/owner/update-image", formData)

//           if(data.success) {
//             fetchUser()
//             toast.success(data.message)
//             setImage('')
//           }
//           else{
//             toast.success(data.message)
//           }
          
//         } catch (error) {
//           toast.error(error.message)
//         }
//     }

//   return (
//     <div className='relative min-h-screen md:flex flex-col items-center pt-8 max-w-13 md:max-w-60 w-full border-borderColor text-sm'>
//       <div className='group relative'>
//         <label htmlFor="image">
//           <img src={image ? URL.createObjectURL(image) : user?.image || assets.user} alt="user" className='h-10 md:h-20 w-10 md:w-20 rounded-full mx-auto' />
//           <input type="file" id='image' accept='image/*' hidden onChange={e => setImage(e.target.files[0])} />
//           <div className='absolute hidden top-0 right-0 left-0 bottom-0 bg-black/10 rounded-full group-hover:flex items-center justify-center cursor-pointer'>
//             <img src={assets.edit_icon} alt="edit" />
//           </div>
//         </label>
//       </div>

//       {image && (
//         <button className='absolute top-0 right-0 flex p-2 gap-1 bg-primary/10 text-primary cursor-pointer' onClick={updateImage}>Save <img src={assets.check_icon} alt="check" width={13} /></button>
//       )}

//       <p className='mt-2 text-base max-md:hidden'>{user?.name}</p>

//       <div className='w-full'>
//         {ownerMenuLinks.map((link, index) => (
//           <NavLink key={index} to={link.path} className={`relative flex items-center gap-2 w-full py-3 pl-4 first:mt-6 ${link.path === location.pathname ? "bg-primary/10 text-primary" : "text-gray-600"}`}>
//             <img src={link.path === location.pathname ? link.coloredIcon : link.icon} alt="car-icon" />
//             <span className='max-md:hidden'>{link.name}</span>
//             <div className={`${link.path === location.pathname && 'bg-primary'} w-1.5 h-8 rounded-l right-0 absolute`}>

//             </div>
//           </NavLink>
//         ))}

//       </div>
      
//     </div>
//   )
// }

// export default Sidebar



import React, { useState } from 'react'
import { assets, ownerMenuLinks } from '../../assets/assets.js'
import { NavLink, useLocation } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'

const Sidebar = () => {
  const { user, axios, fetchUser, isMainOwner } = useAppContext()
  const location = useLocation()
  const [image, setImage] = useState('')

  const updateImage = async () => {
    try {
      const formData = new FormData()

      formData.append('image', image)

      const { data } = await axios.post(
        '/api/owner/update-image',
        formData
      )

      if (data.success) {
        fetchUser()
        toast.success(data.message)
        setImage('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-gray-200 bg-white text-sm md:min-h-screen md:w-60 md:border-b-0 md:border-r">
      {/* Profile */}
      <div className="relative flex items-center gap-4 px-5 py-5 md:flex-col md:items-center md:px-4 md:pb-7 md:pt-8">
        <div className="group relative shrink-0">
          <label
            htmlFor="image"
            className="relative block cursor-pointer"
          >
            <img
              src={
                image
                  ? URL.createObjectURL(image)
                  : user?.image || assets.user
              }
              alt="Profile"
              className="h-14 w-14 rounded-full border border-gray-200 object-cover transition md:h-20 md:w-20"
            />

            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/0 transition group-hover:bg-black/35">
              <img
                src={assets.edit_icon}
                alt=""
                className="h-5 w-5 opacity-0 transition group-hover:opacity-100"
              />
            </div>

            <input
              type="file"
              id="image"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0] || '')}
            />
          </label>
        </div>

        <div className="min-w-0 flex-1 md:flex-none md:text-center">
          <p className="truncate text-sm font-semibold text-gray-900 md:mt-3 md:text-base">
            {user?.name || 'Owner'}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Vehicle management
          </p>
        </div>

        {image && (
          <button
            type="button"
            onClick={updateImage}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#242424] px-3 py-2 text-xs font-medium text-white transition hover:bg-black md:mt-4"
          >
            Save photo
            <img
              src={assets.check_icon}
              alt=""
              width={13}
              className="brightness-0 invert"
            />
          </button>
        )}
      </div>

      {/* Navigation */}
      <div className="px-3 pb-3 md:flex-1 md:px-3">
        <p className="mb-2 hidden px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-400 md:block">
          Workspace
        </p>

        <nav className="flex gap-2 overflow-x-auto md:flex-col md:gap-1">
          {ownerMenuLinks.filter((link) => link.path === "/owner/requests" ? isMainOwner : true).map((link) => {
            const isActive = location.pathname === link.path

            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={`group relative flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 transition duration-200 md:w-full ${
                  isActive
                    ? 'bg-[#f3f3f1] font-medium text-gray-950'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <img
                  src={isActive ? link.coloredIcon : link.icon}
                  alt=""
                  className="h-5 w-5 shrink-0 object-contain"
                />

                <span className="whitespace-nowrap text-xs md:text-sm">
                  {link.name}
                </span>

                {isActive && (
                  <span className="absolute bottom-2 left-3 right-3 h-0.5 rounded-full bg-gray-900 md:bottom-auto md:left-auto md:right-0 md:top-1/2 md:h-6 md:w-1 md:-translate-y-1/2 md:rounded-l-md md:rounded-r-none" />
                )}
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Footer note */}
      <div className="hidden border-t border-gray-100 px-6 py-5 md:block">
        <p className="text-xs leading-5 text-gray-400">
          Manage your vehicles and bookings from one place.
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
