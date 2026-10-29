// import React, { useEffect, useState } from 'react'
// import { assets } from '../../assets/assets.js'
// import Title from '../../components/Owner/Title.jsx'
// import { useAppContext } from '../../context/AppContext.jsx'
// import toast from 'react-hot-toast'

// const ManageBookings = () => {

//     const {axios, currency} = useAppContext()

//     const [bookings, setBookings] = useState([])
  
//     const fetchOwnerBookings = async () => {
//       try {
//         const {data} = await axios.get("/api/booking/owner")

//         if(data.success){
//           setBookings(data.bookings)
//         }
//         else {
//           toast.error(data.message)
//         }
        
//       } catch (error) {
//         toast.error(error.message)
//       }
//     }

  
//     const changeBookingStatus = async (bookingId, status) => {
//       try {
//         const {data} = await axios.post("/api/booking/change-status", {bookingId, status})

//         if(data.success){
//           toast.success(data.message)
//           fetchOwnerBookings()
//         }
//         else {
//           toast.error(data.message)
//         }
        
//       } catch (error) {
//         toast.error(error.message)
//       }
//     }
  
//     useEffect(() => {
//       fetchOwnerBookings()
//     }, [])

//   return (
//     <div className='px-4 pt-10 md:px-10 w-full'>
//       <Title title='Manage Bookings' subTitle='Track all customer bookings, approve or cancel requests, and manage booking statuses.' />

//       <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>
//         <table className='w-full border-collapse text-left text-sm text-gray-600'>
//           <thead className='text-gray-500'>
//             <tr>
//               <th className='p-3 font-medium'>Car</th>
//               <th className='p-3 font-medium max-md:hidden'>Date Range</th>
//               <th className='p-3 font-medium'>Total</th>
//               <th className='p-3 font-medium max-md:hidden'>Payment</th>
//               <th className='p-3 font-medium'>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {bookings.map((booking, index) => (
//               <tr key={index} className='border-t border-borderColor'>
//                 <td className='p-3 flex items-center gap-3'>
//                   <img src={booking.car.image} alt="car-image" className='w-12 h-12 aspect-square rounded-md object-cover' />
//                   <div className='max-md:hidden'>
//                     <p className='font-medium'>{booking.car.brand} {booking.car.model}</p>
//                     <p className='flex items-center gap-1 text-xs text-gray-500'>{booking.car.seating_capacity} <div className='h-1 w-1 rounded-full bg-gray-500'></div> {booking.car.transmission}</p>
//                   </div>
//                 </td>

//                 <td className='p-3 max-md:hidden'>{booking.pickupDate.split('T')[0]} To {booking.returnDate.split('T')[0]}</td>
//                 <td className='p-3'>{currency} {booking.price}</td>
//                 <td className='p-3 max-md:hidden'>
//                   <span className='bg-gray-100 px-3 py-1 rounded-full text-xs' >
//                     Offline
//                   </span>
//                 </td>
//                 <td className='p-3'>
//                   {booking.status === "pending" ? (
//                     <select onChange={(e) => changeBookingStatus(booking._id, e.target.value)} value={booking.status} className='px-2 py-1.5 mt-1 text-gray-500 border border-borderColor rounded-md outline-none'>
//                       <option value="pending">Pending</option>
//                       <option value="cancelled">Cancelled</option>
//                       <option value="confirmed">Confirmed</option>
//                     </select>
//                   ) : (
//                     <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${booking.status === "confirmed" ? "bg-green-100 text-green-500" : "bg-red-100 text-red-400"}`}>{booking.status}</span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//       </div>
      
//     </div>
//   )
// }

// export default ManageBookings




import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/assets.js'
import Title from '../../components/Owner/Title.jsx'
import { useAppContext } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'

const ManageBookings = () => {
  const { axios, currency } = useAppContext()

  const [bookings, setBookings] = useState([])

  const fetchOwnerBookings = async () => {
    try {
      const { data } = await axios.get('/api/booking/owner')

      if (data.success) {
        setBookings(data.bookings)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post(
        '/api/booking/change-status',
        { bookingId, status }
      )

      if (data.success) {
        toast.success(data.message)
        fetchOwnerBookings()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchOwnerBookings()
  }, [])

  const pendingCount = bookings.filter(
    (booking) => booking.status === 'pending'
  ).length

  const confirmedCount = bookings.filter(
    (booking) => booking.status === 'confirmed'
  ).length

  const cancelledCount = bookings.filter(
    (booking) => booking.status === 'cancelled'
  ).length

  const formatDate = (date) => {
    if (!date) return '—'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const statusStyles = {
    pending: 'bg-amber-50 text-amber-700',
    confirmed: 'bg-emerald-50 text-emerald-700',
    cancelled: 'bg-red-50 text-red-600',
  }

  return (
    <div className="min-h-screen w-full flex-1 bg-[#f8f8f6] px-4 py-8 sm:px-6 md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Page heading */}
        <div className="mb-8">
          <Title
            title="Manage Bookings"
            subTitle="Track customer bookings, review pending requests, and manage reservation statuses."
          />
        </div>

        {/* Booking summary */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-6">
            <p className="text-sm text-gray-500">Total Bookings</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
              {bookings.length}
            </p>
            <p className="mt-2 text-xs text-gray-400">
              All customer reservations
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-gray-500">Pending Requests</p>
              <span className="h-2 w-2 rounded-full bg-amber-400" />
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
              {pendingCount}
            </p>
            <p className="mt-2 text-xs text-gray-400">
              Awaiting your decision
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-gray-500">Confirmed Bookings</p>
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
              {confirmedCount}
            </p>
            <p className="mt-2 text-xs text-gray-400">
              Successfully confirmed
            </p>
          </div>
        </div>

        {/* Bookings table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                All Bookings
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Review reservation details and update pending requests.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-lg border border-gray-200 bg-[#fafaf9] px-3 py-2">
              <span className="text-xs text-gray-500">Cancelled</span>
              <span className="text-sm font-semibold text-gray-800">
                {cancelledCount}
              </span>
            </div>
          </div>

          {bookings.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-190 border-collapse text-left text-sm">
                <thead className="bg-[#fafaf9] text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-medium sm:px-6">
                      Vehicle
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Booking Period
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Total Price
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Payment
                    </th>
                    <th className="px-5 py-4 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {bookings.map((booking) => (
                    <tr
                      key={booking._id}
                      className="transition-colors hover:bg-[#fcfcfb]"
                    >
                      {/* Vehicle */}
                      <td className="px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={booking.car.image}
                            alt={`${booking.car.brand} ${booking.car.model}`}
                            className="h-14 w-20 shrink-0 rounded-xl border border-gray-100 object-cover"
                          />

                          <div>
                            <p className="font-semibold text-gray-900">
                              {booking.car.brand} {booking.car.model}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {booking.car.seating_capacity} seats
                              <span className="mx-1.5">·</span>
                              {booking.car.transmission}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Dates */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {formatDate(booking.pickupDate)}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          To {formatDate(booking.returnDate)}
                        </p>
                      </td>

                      {/* Price */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {currency} {booking.price}
                        </p>
                      </td>

                      {/* Payment */}
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600">
                          Offline
                        </span>
                      </td>

                      {/* Status and actions */}
                      <td className="px-5 py-4">
                        {booking.status === 'pending' ? (
                          <select
                            aria-label={`Update booking status for ${booking.car.brand} ${booking.car.model}`}
                            onChange={(e) =>
                              changeBookingStatus(
                                booking._id,
                                e.target.value
                              )
                            }
                            value={booking.status}
                            className="w-32 cursor-pointer rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium capitalize ${
                              statusStyles[booking.status] ||
                              'bg-gray-100 text-gray-600'
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {booking.status}
                          </span>
                        )}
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
                  src={assets.listIconColored}
                  alt=""
                  className="h-8 w-8 object-contain"
                />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                No bookings yet
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                Customer reservations will appear here when someone books
                one of your listed vehicles.
              </p>
            </div>
          )}

          {/* Footer */}
          {bookings.length > 0 && (
            <div className="border-t border-gray-100 bg-[#fcfcfb] px-5 py-4 sm:px-6">
              <p className="text-xs text-gray-500">
                Showing {bookings.length}{' '}
                {bookings.length === 1 ? 'booking' : 'bookings'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ManageBookings
