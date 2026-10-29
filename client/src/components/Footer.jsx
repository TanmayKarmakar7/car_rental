// import React from "react";
// import { assets } from "../assets/assets.js";
// import {motion} from "motion/react"

// const Footer = () => {
//   return (
//     <motion.div initial={{y: 30, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6}} className="px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500">

//       <motion.div initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6, delay: 0.2}} className="flex flex-wrap justify-between items-start gap-8 pb-6 border-borderColor border-b">
//         <div>
//           <motion.img
//             initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration: 0.5, delay: 0.3}}
//             src={assets.logo}
//             alt="logo"
//             className="h-8 md:h-9"
//           />
//           <motion.p initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration: 0.5, delay: 0.4}} className="max-w-80 mt-3">
//             Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
//           </motion.p>
//           <motion.div initial={{opacity: 0}} whileInView={{opacity:1}} transition={{duration: 0.5, delay: 0.5}} className="flex items-center gap-3 mt-6">
//             <a href="/">
//                 <img src={assets.facebook_logo} alt="facebook" className="w-5 h-5" />
//             </a>
//             <a href="/">
//                 <img src={assets.instagram_logo} alt="instagram" className="w-5 h-5" />
//             </a>
//             <a href="/">
//                 <img src={assets.twitter_logo} alt="twitter" className="w-5 h-5" />
//             </a>
//             <a href="/">
//                 <img src={assets.gmail_logo} alt="gmail" className="w-5 h-5" />
//             </a>

//           </motion.div>
//         </div>

//         <motion.div initial={{y: 20, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6, delay: 0.4}} className="flex flex-wrap items-center gap-10 sm:gap-25 md:gap-36">
//             <div>
//                 <p className="text-base font-medium text-gray-800 uppercase">Quick Links</p>
//                 <ul className="mt-3 flex flex-col gap-1.5">
//                     <li>
//                     <a href="/">Home</a>
//                     </li>
//                     <li>
//                     <a href="/cars">Browse Cars</a>
//                     </li>
//                     <li>
//                     <a href="/my-bookings">My Bookings</a>
//                     </li>
//                     <li>
//                     <a href="https://tanmaykarmakar.netlify.app/" target="_blank">About Developer</a>
//                     </li>
//                 </ul>
//             </div>

//             <div>
//                 <p className="text-base font-medium text-gray-800 uppercase">Resources</p>
//                 <ul className="mt-3 flex flex-col gap-1.5">
//                     <li>
//                     <a href="/">Help Center</a>
//                     </li>
//                     <li>
//                     <a href="/">Terms of Service</a>
//                     </li>
//                     <li>
//                     <a href="/">Privacy Policy</a>
//                     </li>
//                     <li>
//                     <a href="/">Insurance</a>
//                     </li>
//                 </ul>
//             </div>

//             <div>
//                 <p className="text-base font-medium text-gray-800 uppercase">Contact</p>
//                 <ul className="mt-3 flex flex-col gap-1.5">
//                     <li>
//                       Park Street Kolkata
//                     </li>
//                     <li>
//                     West Bengal, India - 700016
//                     </li>
//                     <li>
//                     +91 0123456789
//                     </li>
//                     <li>
//                     info@example.com
//                     </li>
//                 </ul>
//             </div>

//         </motion.div>
//       </motion.div>

//       <motion.div initial={{y: 10, opacity: 0}} whileInView={{y: 0, opacity:1}} transition={{duration: 0.6, delay: 0.6}} className="flex flex-col md:flex-row gap-2 items-center justify-between py-5">
//         <p>
//           © {new Date().getFullYear()}{" "}
//           <a href="/">Car Rental</a>. All rights reserved.
//         </p>
//         <ul className="flex items-center gap-4">
//           <li>
//             <a href="/">Privacy</a>
//           </li>

//           <li>|</li>

//           <li>
//             <a href="/">Terms</a>
//           </li>

//           <li>|</li>
          
//           <li>
//             <a href="/">Cookies</a>
//           </li>
//         </ul>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default Footer;



import React from "react";
import { assets } from "../assets/assets.js";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <motion.footer
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-[#f8f8f6] px-6 text-sm text-gray-500 pt-14 sm:px-8 md:px-16 md:pt-16 lg:px-24 xl:px-32"
    >
      {/* Main Footer */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex flex-col justify-between gap-12 border-b border-gray-200 pb-10 md:flex-row md:gap-10 md:pb-12"
      >
        {/* Brand */}
        <div className="max-w-sm">
          <motion.a
            href="/"
            aria-label="Car Rental home"
            className="inline-block"
            whileHover={{ scale: 1.02 }}
          >
            <motion.img
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              src={assets.logo}
              alt="logo"
              className="h-9 w-auto object-contain"
            />
          </motion.a>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 max-w-80 text-sm leading-7 text-gray-500"
          >
            Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 flex items-center gap-3"
          >
            {[
              { icon: assets.facebook_logo, name: "Facebook" },
              { icon: assets.instagram_logo, name: "Instagram" },
              { icon: assets.twitter_logo, name: "Twitter" },
              { icon: assets.gmail_logo, name: "Gmail" },
            ].map((social) => (
              <a
                key={social.name}
                href="/"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white transition-all duration-200 hover:border-gray-900 hover:bg-gray-900"
              >
                <img
                  src={social.icon}
                  alt=""
                  className="h-4 w-4 object-contain transition-opacity duration-200"
                />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Footer Links */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 sm:gap-x-10 lg:gap-x-16"
        >
          {/* Quick Links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-900">
              Quick Links
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a href="/" className="transition-colors duration-200 hover:text-gray-950">
                  Home
                </a>
              </li>
              <li>
                <a href="/cars" className="transition-colors duration-200 hover:text-gray-950">
                  Browse Cars
                </a>
              </li>
              <li>
                <a href="/my-bookings" className="transition-colors duration-200 hover:text-gray-950">
                  My Bookings
                </a>
              </li>
              <li>
                <a
                  href="https://tanmaykarmakar.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors duration-200 hover:text-gray-950"
                >
                  About Developer
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-900">
              Resources
            </p>

            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a href="/" className="transition-colors duration-200 hover:text-gray-950">
                  Help Center
                </a>
              </li>
              <li>
                <a href="/" className="transition-colors duration-200 hover:text-gray-950">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/" className="transition-colors duration-200 hover:text-gray-950">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/" className="transition-colors duration-200 hover:text-gray-950">
                  Insurance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-900">
              Contact
            </p>

            <ul className="mt-5 flex flex-col gap-3 leading-6">
              <li>Park Street Kolkata</li>
              <li>West Bengal, India - 700016</li>
              <li>+91 0123456789</li>
              <li>info@example.com</li>
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row"
      >
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()}{" "}
          <a href="/" className="font-medium text-gray-800 transition-colors hover:text-gray-500">
            Car Rental
          </a>
          . All rights reserved.
        </p>

        <p className="text-center sm:text-left">
          Developed By{" "}
          <a href="https://tanmaykarmakar.netlify.app/" target="_blank" className="font-medium text-gray-800 transition-colors hover:text-gray-500">
            Tanmay Karmakar
          </a>
        </p>

        <ul className="flex items-center gap-3">
          <li>
            <a href="/" className="transition-colors hover:text-gray-950">
              Privacy
            </a>
          </li>

          <li className="text-gray-300">|</li>

          <li>
            <a href="/" className="transition-colors hover:text-gray-950">
              Terms
            </a>
          </li>

          <li className="text-gray-300">|</li>

          <li>
            <a href="/" className="transition-colors hover:text-gray-950">
              Cookies
            </a>
          </li>
        </ul>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
