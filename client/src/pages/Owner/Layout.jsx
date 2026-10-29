// import React, { useEffect } from 'react'
// import NavbarOwner from '../../components/Owner/NavbarOwner'
// import Sidebar from '../../components/Owner/Sidebar'
// import { Outlet } from 'react-router-dom'
// import { useAppContext } from '../../context/AppContext'

// const Layout = () => {

//   const {isOwner, navigate} = useAppContext()

//   useEffect(() => {
//     if(!isOwner){
//       navigate("/")
//     }
//   }, [isOwner])

//   return (
//     <div className='flex flex-col'>
//       <NavbarOwner />
//       <div className='flex'>
//         <Sidebar />
//         <Outlet />
//       </div>
//     </div>
//   )
// }

// export default Layout



import React, { useEffect } from 'react';
import NavbarOwner from '../../components/Owner/NavbarOwner';
import Sidebar from '../../components/Owner/Sidebar';
import { Outlet } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

const Layout = () => {

    const { isOwner, navigate, authLoading } = useAppContext();

    useEffect(() => {
        if (!authLoading && !isOwner) {
            navigate("/");
        }
    }, [isOwner, authLoading, navigate]);

    if (authLoading) {
        return <div className="p-8 text-center">Loading dashboard...</div>;
    }

    return (
        <div className="flex min-h-screen flex-col bg-[#f8f8f6]">
            <NavbarOwner />

            <div className="flex flex-1 flex-col md:flex-row">
                {/* Sidebar */}
                <div className="w-full shrink-0 md:w-60">
                    <Sidebar />
                </div>

                {/* Page Content */}
                <main className="min-w-0 flex-1 overflow-x-auto p-4 sm:p-6 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
