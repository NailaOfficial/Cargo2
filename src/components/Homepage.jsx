// CargoLogistics_UI_Component.jsx
// React component using Tailwind CSS, styled similar to BPL Cargo design but with Royal Blue & SeaGreen theme.
// Using uploaded background image p1.webp.

import React from 'react';

export default function CargoUI() {
  return (
    <div className="min-h-screen font-sans bg-white">
      {/* Header */}
      <header className="w-full bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="h-16" />
            {/* <span className="font-bold text-lg text-blue-500">ABC Cargo</span> */}
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a href="#home" className="hover:text-royalblue">Home</a>
            <a href="#services" className="hover:text-royalblue">Services</a>
            <a href="#about" className="hover:text-royalblue">About us</a>
            <a href="#contact" className="hover:text-royalblue">Contact</a>
            <a href="#blogs" className="hover:text-royalblue">Blogs</a>
            {/* <button className="ml-2 px-4 py-2 rounded-md text-white font-medium" style={{background: 'linear-gradient(90deg,#2038ee,#20c997)'}}>Free Quote</button> */}
          </nav>

          <div className="md:hidden">
            <button aria-label="menu" className="p-2 rounded-md bg-gray-100 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
<section id="home" className="relative">
  <div
    className="h-[90vh] bg-cover bg-center flex items-center justify-center relative"
    style={{ backgroundImage: `url('/n1.png')` }}
  >
    {/* Overlay (dark transparent layer for dim effect) */}
    <div className="absolute inset-0 bg-black/50"></div>

    <div className="relative z-10 max-w-3xl text-center px-6">
      {/* Heading */}
      <h2 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-800 via-blue-800 to-pink-800 bg-clip-text text-transparent">
        Delivering happiness across the world.
      </h2>

      {/* Subtitle */}
      <p className="mt-3 text-lg text-gray-200">
        Fast and secure cargo & couriers worldwide.
      </p>

      {/* Tracking input */}
      <div className="mt-6 flex w-full max-w-lg mx-auto shadow-lg rounded-md overflow-hidden border border-gray-300 bg-gray-300">
        <input
          type="text"
          placeholder="Enter Invoice No."
          className="flex-1 px-4 py-3 focus:outline-none text-gray-800"
        />
        <button
          className="px-6 py-3 font-medium text-white bg-gradient-to-r from-indigo-600 to-blue-500 hover:opacity-90 transition"
        >
          TRACK IT
        </button>
      </div>

      {/* Secondary Button */}
      <button
        className="mt-6 px-5 py-3 rounded-md font-medium text-white bg-gradient-to-r from-purple-600 to-pink-500 shadow-md hover:opacity-90 transition"
      >
        Track Package
      </button>
    </div>
  </div>
</section>



      {/* Footer */}
      {/* <footer className="bg-slate-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm">© {new Date().getFullYear()} ABC Cargo. All rights reserved.</div>
        
        </div>
      </footer> */}
    </div>
  );
}






// import React, { useState } from "react";
// import { FaWhatsapp, FaEnvelope, FaPhone, FaTimes, FaChevronUp } from "react-icons/fa";

// const Footer: React.FC = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [showScroll, setShowScroll] = useState(false);

//   // Scroll-to-top toggle logic
//   const handleScroll = () => {
//     if (window.scrollY > 200) {
//       setShowScroll(true);
//     } else {
//       setShowScroll(false);
//     }
//   };

//   React.useEffect(() => {
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="relative bg-black text-white pt-10 pb-5">
//       {/* --- Normal Footer Content --- */}
//       <div className="container mx-auto px-6">
//         <div className="flex justify-between items-start">
//           <div>
//             <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
//             <ul className="space-y-2">
//               <li>Testimonials</li>
//               <li>Blogs</li>
//               <li>Privacy Policy</li>
//               <li>FAQ</li>
//               <li>T&C</li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="text-xl font-semibold mb-3">Head Office</h3>
//             <p>King Saud Street, P.O.Box 63007, Dammam – 31516.</p>
//             <p>📞 +966 13 832 6868</p>
//             <p>✉ sales@bplcargo.com</p>
//           </div>
//         </div>
//         <p className="text-center mt-6 text-sm">
//           ©2023 BPL Cargo . All rights reserved
//         </p>
//       </div>

//       {/* --- Floating Contact Buttons --- */}
//       <div className="fixed right-4 bottom-28 flex flex-col items-center space-y-3">
//         {isOpen && (
//           <>
//             <a
//               href="https://wa.me/966138326868"
//               className="w-12 h-12 rounded-full flex items-center justify-center text-white"
//               style={{ backgroundColor: "#25D366" }}
//             >
//               <FaWhatsapp size={22} />
//             </a>
//             <a
//               href="mailto:sales@bplcargo.com"
//               className="w-12 h-12 rounded-full flex items-center justify-center text-white"
//               style={{ backgroundColor: "#6A994E" }}
//             >
//               <FaEnvelope size={20} />
//             </a>
//             <a
//               href="tel:+966138326868"
//               className="w-12 h-12 rounded-full flex items-center justify-center text-white"
//               style={{ backgroundColor: "#1E40AF" }}
//             >
//               <FaPhone size={20} />
//             </a>
//             <button
//               onClick={() => setIsOpen(false)}
//               className="w-12 h-12 rounded-full flex items-center justify-center text-white"
//               style={{ backgroundColor: "#3B3B98" }}
//             >
//               <FaTimes size={22} />
//             </button>
//           </>
//         )}
//         {!isOpen && (
//           <button
//             onClick={() => setIsOpen(true)}
//             className="w-12 h-12 rounded-full flex items-center justify-center text-white bg-red-600 shadow-lg"
//           >
//             +
//           </button>
//         )}
//       </div>

//       {/* --- Scroll to Top Button --- */}
//       {showScroll && (
//         <button
//           onClick={scrollToTop}
//           className="fixed right-4 bottom-4 w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 transition"
//         >
//           <FaChevronUp size={20} />
//         </button>
//       )}
//     </footer>
//   );
// };

// export default Footer;













