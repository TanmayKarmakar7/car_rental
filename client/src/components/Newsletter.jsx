// import React from "react";
// import {motion} from "motion/react"

// const Newsletter = () => {
//   return (
//     <motion.div initial={{y: 30, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6, ease: "easeOut"}} viewport={{once: true, amount: 0.3}} className="flex flex-col items-center justify-center text-center space-y-2 max-md:px-4 my-10 mb-40">
      
//       <motion.h1 initial={{y: 50, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.5, delay: 0.2}} className="md:text-4xl text-2xl font-semibold">Never Miss a Deal!</motion.h1>

//       <motion.p initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.5, delay: 0.3}} className="md:text-lg text-gray-500/70 pb-8">
//         Subscribe to get the latest offers, new arrivals, and exclusive
//         discounts
//       </motion.p>

//       <motion.form initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.5, delay: 0.4}} className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12">
//         <input
//           className="border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500"
//           type="text"
//           placeholder="Enter your email id"
//           required
//         />
//         <button
//           type="submit"
//           className="md:px-12 px-8 h-full text-white bg-primary hover:bg-primary-dull transition-all cursor-pointer rounded-md rounded-l-none"
//         >
//           Subscribe
//         </button>
//       </motion.form>
//     </motion.div>
//   );
// };

// export default Newsletter;




import React from "react";
import { motion } from "motion/react"

const Newsletter = () => {
    return (
        <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto flex w-full flex-col items-center justify-center bg-[#f8f8f6] px-5 py-16 text-center sm:px-8 md:py-20"
        >

            {/* Section label */}
            <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-gray-500"
            >
                Stay in the know
            </motion.p>

            {/* Heading */}
            <motion.h1
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-3xl font-semibold tracking-tight text-[#202020] sm:text-4xl md:text-5xl"
            >
                Never miss a{" "}
                <span className="font-normal text-gray-400">deal.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base"
            >
                Subscribe to get the latest offers, new arrivals, and exclusive
                discounts on your next drive.
            </motion.p>

            {/* Email subscription form */}
            <motion.form
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-9 flex h-14 w-full max-w-xl items-stretch rounded-full border border-[#deded8] bg-white p-1.5 transition-all duration-300 focus-within:border-[#999991] focus-within:shadow-[0_0_0_4px_rgba(0,0,0,0.03)] sm:h-16"
            >
                <input
                    className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-sm text-[#202020] outline-none placeholder:text-gray-400 sm:px-6"
                    type="text"
                    placeholder="Enter your email address"
                    required
                />

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="shrink-0 rounded-full bg-[#202020] px-5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#3b3b3b] focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 sm:px-9"
                >
                    Subscribe
                </motion.button>
            </motion.form>

            {/* Supporting text */}
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-5 text-xs text-gray-400"
            >
                Exclusive offers, delivered straight to your inbox.
            </motion.p>

        </motion.div>
    );
};

export default Newsletter;
