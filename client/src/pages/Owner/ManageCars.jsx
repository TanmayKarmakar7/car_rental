// import React, { useEffect, useState } from 'react'
// import { assets } from '../../assets/assets.js'
// import Title from '../../components/Owner/Title.jsx'
// import { useAppContext } from '../../context/AppContext.jsx';
// import toast from 'react-hot-toast';

// const ManageCars = () => {

//   const {currency, axios, isOwner} = useAppContext()

//   const [cars, setCars] = useState([])

//   const fetchOwnerCars = async () => {
//     try {
//       const {data} = await axios.get("/api/owner/cars")

//       if(data.success){
//         setCars(data.cars)
//       }
//       else {
//         toast.error(data.message)
//       }
      
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }


//   const toggleAvailability = async (carId) => {
//     try {
//       const {data} = await axios.post("/api/owner/toggle-car", {carId})

//       if(data.success){
//         toast.success(data.message)
//         fetchOwnerCars()
//       }
//       else {
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }


//   const deleteCar = async (carId) => {
//     try {

//       const confirm = window.confirm("Are you sure you want to delete this car?")

//       if(!confirm) return null

//       const {data} = await axios.post("/api/owner/delete-car", {carId})

//       if(data.success){
//         toast.success(data.message)
//         fetchOwnerCars()
//       }
//       else {
//         toast.error(data.message)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(() => {
//     isOwner && fetchOwnerCars()
//   }, [isOwner])

//   return (
//     <div className='px-4 pt-10 md:px-10 w-full'>
//       <Title title='Manage Cars' subTitle='View all listed cars, update their details, or remove them from the booking platform.' />

//       <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>
//         <table className='w-full border-collapse text-left text-sm text-gray-600'>
//           <thead className='text-gray-500'>
//             <tr>
//               <th className='p-3 font-medium'>Car</th>
//               <th className='p-3 font-medium max-md:hidden'>Category</th>
//               <th className='p-3 font-medium'>Price</th>
//               <th className='p-3 font-medium max-md:hidden'>Status</th>
//               <th className='p-3 font-medium'>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {cars.map((car, index) => (
//               <tr key={index} className='border-t border-borderColor'>
//                 <td className='p-3 flex items-center gap-3'>
//                   <img src={car.image} alt="car-image" className='w-12 h-12 aspect-square rounded-md object-cover' />
//                   <div className='max-md:hidden'>
//                     <p className='font-medium'>{car.brand} {car.model}</p>
//                     <p className='flex items-center gap-1 text-xs text-gray-500'>{car.seating_capacity} <div className='h-1 w-1 rounded-full bg-gray-500'></div> {car.transmission}</p>
//                   </div>
//                 </td>

//                 <td className='p-3 max-md:hidden'>{car.category}</td>
//                 <td className='p-3'>{currency} {car.pricePerDay}/day</td>
//                 <td className='p-3 max-md:hidden'>
//                   <span className={`px-3 py-1 rounded-full text-xs ${car.isAvailable ? "bg-green-100 text-green-500" : "bg-red-100 text-red-400"}`}>
//                     {car.isAvailable ? 'Available' : 'Unavailable'}
//                   </span>
//                 </td>
//                 <td className='p-3 flex items-center'>
//                   <img src={car.isAvailable ? assets.eye_close_icon : assets.eye_icon} alt="eye-icon" className='cursor-pointer pb-1' onClick={() => toggleAvailability(car._id)} />
//                   <img src={assets.delete_icon} alt="delete-icon" className='cursor-pointer pb-1' onClick={() => deleteCar(car._id)} />
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//       </div>
      
//     </div>
//   )
// }

// export default ManageCars




import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets.js'
import Title from '../../components/Owner/Title.jsx'
import { useAppContext } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'

const ManageCars = () => {
  const { currency, axios, isOwner } = useAppContext()

  const [cars, setCars] = useState([])

  const fetchOwnerCars = async () => {
    try {
      const { data } = await axios.get('/api/owner/cars')

      if (data.success) {
        setCars(data.cars)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post(
        '/api/owner/toggle-car',
        { carId }
      )

      if (data.success) {
        toast.success(data.message)
        fetchOwnerCars()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const deleteCar = async (carId) => {
    try {
      const confirmDelete = window.confirm(
        'Are you sure you want to delete this car?'
      )

      if (!confirmDelete) return null

      const { data } = await axios.post(
        '/api/owner/delete-car',
        { carId }
      )

      if (data.success) {
        toast.success(data.message)
        fetchOwnerCars()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    isOwner && fetchOwnerCars()
  }, [isOwner])

  return (
    <div className="min-h-screen w-full flex-1 bg-[#f8f8f6] px-4 py-8 sm:px-6 md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Page heading */}
        <div className="mb-8">
          <Title
            title="Manage Cars"
            subTitle="View all listed cars, update their availability, or remove them from the booking platform."
          />
        </div>

        {/* Summary */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-gray-200/80 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-sm text-gray-500">
              Your vehicle inventory
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight text-gray-900">
                {cars.length}
              </span>
              <span className="text-sm text-gray-500">
                {cars.length === 1 ? 'listed vehicle' : 'listed vehicles'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="rounded-xl border border-gray-200 bg-[#fafaf9] px-4 py-3">
              <p className="text-xs text-gray-500">Available</p>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {cars.filter((car) => car.isAvailable).length}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-[#fafaf9] px-4 py-3">
              <p className="text-xs text-gray-500">Unavailable</p>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {cars.filter((car) => !car.isAvailable).length}
              </p>
            </div>
          </div>
        </div>

        {/* Cars table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
            <h2 className="text-base font-semibold text-gray-900">
              All Vehicles
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage your listed vehicles and their booking availability.
            </p>
          </div>

          {cars.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-162.5 border-collapse text-left text-sm">
                <thead className="bg-[#fafaf9] text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-medium sm:px-6">
                      Vehicle
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Category
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Daily Price
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Status
                    </th>
                    <th className="px-5 py-4 text-right font-medium sm:px-6">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {cars.map((car) => (
                    <tr
                      key={car._id}
                      className="transition-colors hover:bg-[#fcfcfb]"
                    >
                      {/* Vehicle */}
                      <td className="px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={car.image}
                            alt={`${car.brand} ${car.model}`}
                            className="h-14 w-20 shrink-0 rounded-xl border border-gray-100 object-cover"
                          />

                          <div className="min-w-0">
                            <p className="font-semibold text-gray-900">
                              {car.brand} {car.model}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {car.seating_capacity} seats
                              <span className="mx-1.5">·</span>
                              {car.transmission}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-5 py-4">
                        <span className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-medium text-gray-600">
                          {car.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {currency} {car.pricePerDay}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          per day
                        </p>
                      </td>

                      {/* Availability */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
                            car.isAvailable
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              car.isAvailable
                                ? 'bg-emerald-500'
                                : 'bg-gray-400'
                            }`}
                          />
                          {car.isAvailable ? 'Available' : 'Unavailable'}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 sm:px-6">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title={
                              car.isAvailable
                                ? 'Mark as unavailable'
                                : 'Mark as available'
                            }
                            aria-label={
                              car.isAvailable
                                ? `Mark ${car.brand} ${car.model} as unavailable`
                                : `Mark ${car.brand} ${car.model} as available`
                            }
                            onClick={() => toggleAvailability(car._id)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:border-gray-400 hover:bg-gray-50"
                          >
                            <img
                              src={
                                car.isAvailable
                                  ? assets.eye_close_icon
                                  : assets.eye_icon
                              }
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </button>

                          <button
                            type="button"
                            title="Delete vehicle"
                            aria-label={`Delete ${car.brand} ${car.model}`}
                            onClick={() => deleteCar(car._id)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:border-red-200 hover:bg-red-50"
                          >
                            <img
                              src={assets.delete_icon}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center px-5 py-16 text-center sm:py-20">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-200 bg-[#fafaf9]">
                <img
                  src={assets.carIconColored || assets.upload_icon}
                  alt=""
                  className="h-8 w-8 object-contain"
                />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                No cars listed yet
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                Your listed vehicles will appear here, where you can manage
                their availability and remove them when needed.
              </p>
            </div>
          )}

          {/* Footer */}
          {cars.length > 0 && (
            <div className="border-t border-gray-100 bg-[#fcfcfb] px-5 py-4 sm:px-6">
              <p className="text-xs text-gray-500">
                Showing {cars.length} {cars.length === 1 ? 'vehicle' : 'vehicles'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ManageCars
