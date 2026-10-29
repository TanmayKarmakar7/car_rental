// import React, { useState } from 'react'
// import { assets } from '../assets/assets.js';
// import { useAppContext } from '../context/AppContext.jsx';
// import toast from 'react-hot-toast';

// const Login = () => {

//     const [state, setState] = React.useState("login");
//     const [name, setName] = React.useState("");
//     const [email, setEmail] = React.useState("");
//     const [password, setPassword] = React.useState("");
//     const [showPassword, setShowPassword] = useState(false)

//     const {setShowLogin, axios, setToken, navigate} = useAppContext()

//     const onSubmitHandler = async (e) => {
//         try {
//             e.preventDefault()

//             const {data} = await axios.post(`/api/user/${state}`, {name, email, password})

//             if (data.success){
//                 navigate("/")
//                 setToken(data.token)
//                 localStorage.setItem("token", data.token)
//                 setShowLogin(false)
//             }
//             else {
//                 toast.error(data.message)
//             }
            
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//   return (
//     <div onClick={() => setShowLogin(false)} className='fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center text-sm text-gray-600 bg-black/50 backdrop-blur-xs'>
//         <form onSubmit={onSubmitHandler} onClick={(e) => e.stopPropagation()} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-88 text-gray-500 rounded-lg shadow-xl border border-gray-200 bg-white">
//             <p className="text-2xl font-medium m-auto">
//                 <span className="text-primary">User</span> {state === "login" ? "Login" : "Sign Up"}
//             </p>
//             {state === "register" && (
//                 <div className="w-full">
//                     <p>Name</p>
//                     <input onChange={(e) => setName(e.target.value)} value={name} placeholder="Enter your full name" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="text" required />
//                 </div>
//             )}
//             <div className="w-full ">
//                 <p>Email</p>
//                 <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="Enter your email id" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" type="email" required />
//             </div>
//             <div className="w-full relative">
//                 <p>Password</p>
//                 <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="Enter your password" className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary " type={showPassword ? "password" : "text"} required />
//                 <img onClick={() => setShowPassword(prev => !prev)} src={showPassword ? assets.eye_icon : assets.eye_close_icon} alt="eye-icon" className='absolute right-0 top-6 cursor-pointer' />
//             </div>
//             {state === "register" ? (
//                 <p>
//                     Already have account? <span onClick={() => setState("login")} className="text-primary cursor-pointer">click here</span>
//                 </p>
//             ) : (
//                 <p>
//                     Create an account? <span onClick={() => setState("register")} className="text-primary cursor-pointer">click here</span>
//                 </p>
//             )}
//             <button className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-2 rounded-md cursor-pointer">
//                 {state === "register" ? "Create Account" : "Login"}
//             </button>
//         </form>
      
//     </div>
//   )
// }

// export default Login





import React, { useState } from 'react';
import { assets } from '../assets/assets.js';
import { useAppContext } from '../context/AppContext.jsx';
import toast from 'react-hot-toast';

const Login = () => {
    const [state, setState] = useState('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const { setShowLogin, axios, setToken, navigate } = useAppContext();

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();

            const { data } = await axios.post(`/api/user/${state}`, {
                name,
                email,
                password,
            });

            if (data.success) {
                navigate('/');
                setToken(data.token);
                localStorage.setItem('token', data.token);
                setShowLogin(false);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div
            onClick={() => setShowLogin(false)}
            className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
        >
            <form
                onSubmit={onSubmitHandler}
                onClick={(e) => e.stopPropagation()}
                className="relative my-auto flex w-full max-w-100 flex-col gap-5 rounded-2xl border border-white/60 bg-white p-7 shadow-2xl shadow-black/10 sm:p-9"
            >
                {/* Close Button */}
                <button
                    type="button"
                    onClick={() => setShowLogin(false)}
                    aria-label="Close login form"
                    className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-xl text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
                >
                    &times;
                </button>

                {/* Heading */}
                <div className="mb-2 text-center">
                    {/* <div className="mx-auto mb-5 flex h-12 w-fit px-10 items-center justify-center rounded-2xl bg-gray-900 text-lg font-semibold tracking-wide text-white">
                        {state === 'login' ? 'Login' : 'Sign Up'}
                    </div> */}

                    <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                        {state === 'login' ? 'Welcome back' : 'Create your account'}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        {state === 'login'
                            ? 'Sign in to continue your journey.'
                            : 'Join us and find your perfect ride.'}
                    </p>
                </div>

                {/* Name */}
                {state === 'register' && (
                    <div className="w-full">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Full name
                        </label>
                        <input
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                            placeholder="Enter your full name"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5"
                            type="text"
                            autoComplete="name"
                            required
                        />
                    </div>
                )}

                {/* Email */}
                <div className="w-full">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Email address
                    </label>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5"
                        type="email"
                        autoComplete="email"
                        required
                    />
                </div>

                {/* Password */}
                <div className="w-full">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Password
                    </label>

                    <div className="relative">
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            placeholder="Enter your password"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 pr-12 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete={
                                state === 'login'
                                    ? 'current-password'
                                    : 'new-password'
                            }
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-md p-1 transition-opacity hover:opacity-70"
                        >
                            <img
                                src={
                                    showPassword
                                        ? assets.eye_icon
                                        : assets.eye_close_icon
                                }
                                alt=""
                                className="w-full opacity-60"
                            />
                        </button>
                    </div>
                </div>

                {/* Switch Login / Register */}
                <p className="text-sm text-gray-500">
                    {state === 'register'
                        ? 'Already have an account? '
                        : "Don't have an account? "}

                    <button
                        type="button"
                        onClick={() => {
                            setState((prev) =>
                                prev === 'login' ? 'register' : 'login'
                            );
                            setShowPassword(false);
                        }}
                        className="font-semibold text-gray-900 underline decoration-gray-300 underline-offset-4 transition-colors hover:decoration-gray-900"
                    >
                        {state === 'register' ? 'Sign in' : 'Create account'}
                    </button>
                </p>

                {/* Submit */}
                <button
                    type="submit"
                    className="mt-1 w-full rounded-xl bg-gray-900 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-gray-700 active:scale-[0.99]"
                >
                    {state === 'register' ? 'Create Account' : 'Sign In'}
                </button>

                <p className="text-center text-xs leading-5 text-gray-400">
                    Your journey starts here.
                </p>
            </form>
        </div>
    );
};

export default Login;
