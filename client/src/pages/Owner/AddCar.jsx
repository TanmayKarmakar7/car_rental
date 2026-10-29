// import React, { useState } from 'react'
// import Title from '../../components/Owner/Title'
// import { assets } from '../../assets/assets.js'
// import { useAppContext } from '../../context/AppContext.jsx'
// import toast from 'react-hot-toast'

// const AddCar = () => {

//   const {axios} = useAppContext()

//   const [image, setImage] = useState(null)
//   const [car, setCar] = useState({
//     brand: '',
//     model: '',
//     year: 0,
//     pricePerDay: 0,
//     category: '',
//     transmission: '',
//     fuel_type: '',
//     seating_capacity: 0,
//     location: '',
//     description: '',
//   })

//   const [isLoading, setIsLoading] = useState(false)

//   const onSubmitHandler = async (e) => {
//     e.preventDefault()

//     if(isLoading){
//       return null
//     }

//     setIsLoading(true)

//     try {
//       const formData = new FormData()

//       formData.append("image", image)
//       formData.append("carData", JSON.stringify(car))

//       const {data} = await axios.post("/api/owner/add-car", formData)

//       if(data.success){
//         toast.success(data.message)
//         setImage(null)
//         setCar({
//           brand: '',
//           model: '',
//           year: 0,
//           pricePerDay: 0,
//           category: '',
//           transmission: '',
//           fuel_type: '',
//           seating_capacity: 0,
//           location: '',
//           description: '',
//         })
//       }
//       else {
//         toast.error(data.message)
//       } 
//     } catch (error) {
//       toast.error(error.message)
//     }
//     finally{
//       setIsLoading(false)
//     }
//   }

//   return (
//     <div className='px-4 py-10 md:px-10 flex-1'>
//       <Title title='Add New Car' subTitle='Fill in details to list a new car for booking, including pricing, availability, and car specifications.' />

//       <form onSubmit={onSubmitHandler} className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>
//         {/* car image */}
//         <div className='flex items-center gap-2 w-full'>
//           <label htmlFor="car-image">
//             <img src={image ? URL.createObjectURL(image) : assets.upload_icon} alt="image" className='h-14 rounded cursor-pointer' />
//             <input type="file" id='car-image' accept='image/*' hidden onChange={e => setImage(e.target.files[0])} />
//           </label>
//           <p className='text-sm text-gray-500'>{image ? 'Image selected for upload' : 'Upload a picture of your car'}</p>
//         </div>

//         {/* car brand and model */}
//         <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
//           <div className='flex flex-col w-full'>
//             <label>Brand</label>
//             <input type="text" placeholder='Ex ~ BMW, Mercedes, Audi...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.brand} onChange={(e) => setCar({...car, brand: e.target.value})} />
//           </div>

//           <div className='flex flex-col w-full'>
//             <label>Model</label>
//             <input type="text" placeholder='Ex ~ X5, E-Class, M4...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.model} onChange={(e) => setCar({...car, model: e.target.value})} />
//           </div>
//         </div>

//         {/* car year, price and category */}
//         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
//           <div className='flex flex-col w-full'>
//             <label>Year</label>
//             <input type="number" placeholder='2025, 2026...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.year} onChange={(e) => setCar({...car, year: e.target.value})} />
//           </div>

//           <div className='flex flex-col w-full'>
//             <label>Daily Price</label>
//             <input type="number" placeholder='10000, 15000...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.pricePerDay} onChange={(e) => setCar({...car, pricePerDay: e.target.value})} />
//           </div>

//           <div className='flex flex-col w-full'>
//             <label>Category</label>
//             <select onChange={(e) => setCar({...car, category: e.target.value})} value={car.category} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
//               <option value="">Select a category</option>
//               <option value="Sedan">Sedan</option>
//               <option value="SUV">SUV</option>
//               <option value="Van">Van</option>
//               <option value="Sports">Sports</option>
//               <option value="MPV">MPV</option>
//             </select>
//           </div>
//         </div>

//         {/* car transmission, fuel type and seating capacity */}
//         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
//           <div className='flex flex-col w-full'>
//             <label>Transmission</label>
//             <select onChange={(e) => setCar({...car, transmission: e.target.value})} value={car.transmission} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
//               <option value="">Select transmission</option>
//               <option value="Automatic">Automatic</option>
//               <option value="Manual">Manual</option>
//               <option value="Semi-Automatic">Semi-Automatic</option>
//             </select>
//           </div>

//           <div className='flex flex-col w-full'>
//             <label>Fuel Type</label>
//             <select onChange={(e) => setCar({...car, fuel_type: e.target.value})} value={car.fuel_type} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
//               <option value="">Select fuel type</option>
//               <option value="Gas">Gas</option>
//               <option value="Diesel">Diesel</option>
//               <option value="Petrol">Petrol</option>
//               <option value="Electric">Electric</option>
//               <option value="Hybrid">Hybrid</option>
//             </select>
//           </div>

//           <div className='flex flex-col w-full'>
//             <label>Seating Capacity</label>
//             <input type="number" placeholder='4, 5, 7...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.seating_capacity} onChange={(e) => setCar({...car, seating_capacity: e.target.value})} />
//           </div>
//         </div>

//         {/* location */}
//         <div className='grid grid-cols-1'>
//           <label>Location</label>
//           <select onChange={(e) => setCar({...car, location: e.target.value})} value={car.location} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
//               <option value="">Select a location</option>
//               <option value="Mumbai">Mumbai</option>
//               <option value="Delhi">Delhi</option>
//               <option value="Bengaluru">Bengaluru</option>
//               <option value="Hyderabad">Hyderabad</option>
//               <option value="Chennai">Chennai</option>
//               <option value="Kolkata">Kolkata</option>
//               <option value="Pune">Pune</option>
//               <option value="Ahmedabad">Ahmedabad</option>
//             </select>
//         </div>

//         {/* description */}
//         <div className='flex flex-col w-full'>
//             <label>Description</label>
//             <textarea rows={5} placeholder='e.g. A luxurious SUV with a spacious interior and a powerful engine...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' value={car.description} onChange={(e) => setCar({...car, description: e.target.value})} ></textarea>
//           </div>

//           <button className='bg-primary flex items-center justify-center gap-2 py-2.5 rounded-md text-white font-medium w-full cursor-pointer hover:bg-primary-dull transition'>
//             <img src={assets.tick_icon} alt="tick" className='h-5' />
//             {isLoading ? "Listing..." : "List Your Car"}
//           </button>
        
//       </form>
//     </div>
//   )
// }

// export default AddCar




import React, { useState } from 'react'
import Title from '../../components/Owner/Title'
import { assets } from '../../assets/assets.js'
import { useAppContext } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'

const AddCar = () => {
  const { axios } = useAppContext()

  const [image, setImage] = useState(null)
  const [car, setCar] = useState({
    brand: '',
    model: '',
    year: 0,
    pricePerDay: 0,
    category: '',
    transmission: '',
    fuel_type: '',
    seating_capacity: 0,
    location: '',
    description: '',
  })

  const [isLoading, setIsLoading] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    if (isLoading) {
      return null
    }

    setIsLoading(true)

    try {
      const formData = new FormData()

      formData.append('image', image)
      formData.append('carData', JSON.stringify(car))

      const { data } = await axios.post(
        '/api/owner/add-car',
        formData
      )

      if (data.success) {
        toast.success(data.message)
        setImage(null)
        setCar({
          brand: '',
          model: '',
          year: 0,
          pricePerDay: 0,
          category: '',
          transmission: '',
          fuel_type: '',
          seating_capacity: 0,
          location: '',
          description: '',
        })
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition duration-200 focus:border-gray-500 focus:ring-2 focus:ring-gray-100'

  const labelClass =
    'mb-2 block text-sm font-medium text-gray-700'

  const selectClass =
    `${inputClass} appearance-none cursor-pointer`

  return (
    <div className="min-h-screen flex-1 bg-[#f8f8f6] px-4 py-8 sm:px-6 md:px-10 md:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <Title
            title="Add New Car"
            subTitle="Fill in details to list a new car for booking, including pricing, availability, and car specifications."
          />
        </div>

        <form
          onSubmit={onSubmitHandler}
          className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm"
        >
          <div className="space-y-9 p-5 sm:p-8 md:p-10">

            {/* Car image */}
            <section>
              <div className="mb-5">
                <h2 className="text-base font-semibold text-gray-900">
                  Vehicle Image
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Upload a clear photo to showcase your vehicle.
                </p>
              </div>

              <label
                htmlFor="car-image"
                className="group flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-[#fafaf9] p-6 text-center transition hover:border-gray-500 hover:bg-gray-50 sm:flex-row sm:gap-6 sm:text-left"
              >
                <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white">
                  <img
                    src={
                      image
                        ? URL.createObjectURL(image)
                        : assets.upload_icon
                    }
                    alt="Car upload preview"
                    className={`${
                      image
                        ? 'h-full w-full object-cover'
                        : 'h-12 w-12 object-contain'
                    }`}
                  />
                </div>

                <div className="mt-4 sm:mt-0">
                  <p className="text-sm font-semibold text-gray-800">
                    {image ? image.name : 'Choose a car image'}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {image
                      ? 'Image selected and ready to upload.'
                      : 'Click here to browse images from your device.'}
                  </p>
                  <span className="mt-3 inline-flex rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition group-hover:border-gray-400">
                    Browse files
                  </span>
                </div>

                <input
                  type="file"
                  id="car-image"
                  accept="image/*"
                  hidden
                  onChange={(e) =>
                    setImage(e.target.files[0])
                  }
                />
              </label>
            </section>

            <div className="border-t border-gray-100" />

            {/* Brand and model */}
            <section>
              <div className="mb-5">
                <h2 className="text-base font-semibold text-gray-900">
                  Basic Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the make, model, and year of your vehicle.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Brand</label>
                  <input
                    type="text"
                    placeholder="e.g. BMW, Mercedes, Audi"
                    required
                    className={inputClass}
                    value={car.brand}
                    onChange={(e) =>
                      setCar({ ...car, brand: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>Model</label>
                  <input
                    type="text"
                    placeholder="e.g. X5, E-Class, M4"
                    required
                    className={inputClass}
                    value={car.model}
                    onChange={(e) =>
                      setCar({ ...car, model: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>Manufacturing Year</label>
                  <input
                    type="number"
                    placeholder="e.g. 2025"
                    required
                    className={inputClass}
                    value={car.year}
                    onChange={(e) =>
                      setCar({ ...car, year: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>Daily Rental Price</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                      ₹
                    </span>
                    <input
                      type="number"
                      placeholder="e.g. 5000"
                      required
                      className={`${inputClass} pl-9`}
                      value={car.pricePerDay}
                      onChange={(e) =>
                        setCar({
                          ...car,
                          pricePerDay: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    required
                    value={car.category}
                    onChange={(e) =>
                      setCar({ ...car, category: e.target.value })
                    }
                    className={selectClass}
                  >
                    <option value="">Select a category</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Van">Van</option>
                    <option value="Sports">Sports</option>
                    <option value="MPV">MPV</option>
                  </select>
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Specifications */}
            <section>
              <div className="mb-5">
                <h2 className="text-base font-semibold text-gray-900">
                  Vehicle Specifications
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Provide the details customers need before booking.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className={labelClass}>Transmission</label>
                  <select
                    required
                    value={car.transmission}
                    onChange={(e) =>
                      setCar({
                        ...car,
                        transmission: e.target.value,
                      })
                    }
                    className={selectClass}
                  >
                    <option value="">Select transmission</option>
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                    <option value="Semi-Automatic">
                      Semi-Automatic
                    </option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Fuel Type</label>
                  <select
                    required
                    value={car.fuel_type}
                    onChange={(e) =>
                      setCar({
                        ...car,
                        fuel_type: e.target.value,
                      })
                    }
                    className={selectClass}
                  >
                    <option value="">Select fuel type</option>
                    <option value="Gas">Gas</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>
                    Seating Capacity
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 5"
                    required
                    className={inputClass}
                    value={car.seating_capacity}
                    onChange={(e) =>
                      setCar({
                        ...car,
                        seating_capacity: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Location */}
            <section>
              <div className="mb-5">
                <h2 className="text-base font-semibold text-gray-900">
                  Pickup Location
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Select the city where your vehicle is available.
                </p>
              </div>

              <div className="max-w-md">
                <label className={labelClass}>City</label>
                <select
                  required
                  value={car.location}
                  onChange={(e) =>
                    setCar({ ...car, location: e.target.value })
                  }
                  className={selectClass}
                >
                  <option value="">Select a location</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Kolkata">Kolkata</option>
                  <option value="Pune">Pune</option>
                  <option value="Ahmedabad">Ahmedabad</option>
                </select>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* Description */}
            <section>
              <div className="mb-5">
                <h2 className="text-base font-semibold text-gray-900">
                  Vehicle Description
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Describe what makes this car a great choice.
                </p>
              </div>

              <label className={labelClass}>Description</label>
              <textarea
                rows={5}
                placeholder="e.g. A luxurious SUV with a spacious interior and a powerful engine..."
                required
                className={`${inputClass} resize-y leading-6`}
                value={car.description}
                onChange={(e) =>
                  setCar({ ...car, description: e.target.value })
                }
              />
            </section>
          </div>

          {/* Submit */}
          <div className="flex flex-col gap-4 border-t border-gray-100 bg-[#fcfcfb] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:px-10">
            <p className="text-xs leading-5 text-gray-500">
              Please review your vehicle details before listing.
            </p>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#242424] px-7 py-3.5 text-sm font-medium text-white transition duration-200 hover:bg-black focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <img
                src={assets.tick_icon}
                alt=""
                className="h-4 w-4 object-contain"
              />
              {isLoading ? 'Listing...' : 'List Your Car'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddCar
