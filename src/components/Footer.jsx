// import { Facebook, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="bg-gray-900 text-gray-200">
//       {/* Top Section */}
//       <div className="bg-blue-600 p-6 text-center">
//         <h2 className="text-2xl font-semibold">Get in touch with us</h2>
//         <button className="mt-4 border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-blue-600 transition">
//           Contact Us
//         </button>
//       </div>

//       {/* Middle Section */}
//       <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
//         {/* Quick Links */}
//         <div>
//           <h3 className="text-lg font-bold mb-4">Quick Links</h3>
//           <ul className="space-y-2">
//             <li><a href="#" className="hover:text-blue-400">Testimonials</a></li>
//             <li><a href="#" className="hover:text-blue-400">Blogs</a></li>
//             <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
//             <li><a href="#" className="hover:text-blue-400">FAQ</a></li>
//             <li><a href="#" className="hover:text-blue-400">T&amp;C</a></li>
//           </ul>

//           {/* Social Icons */}
//           <div className="flex space-x-4 mt-6">
//             <a href="#" className="bg-blue-600 p-2 rounded-full hover:bg-blue-500">
//               <Facebook size={20} />
//             </a>
//             <a href="#" className="bg-blue-600 p-2 rounded-full hover:bg-blue-500">
//               <Instagram size={20} />
//             </a>
//             <a href="mailto:info@yourcargo.com" className="bg-blue-600 p-2 rounded-full hover:bg-blue-500">
//               <Mail size={20} />
//             </a>
//           </div>
//         </div>

//         {/* Head Office */}
//         <div>
//           <h3 className="text-lg font-bold mb-4">Head Office</h3>
//           <ul className="space-y-3">
//             <li className="flex items-start space-x-2">
//               <MapPin className="text-blue-400" size={18} />
//               <span>King Saud Street, P.O.Box 12345, Riyadh – 11564</span>
//             </li>
//             <li className="flex items-center space-x-2">
//               <Phone className="text-blue-400" size={18} />
//               <span>+966 11 123 4567</span>
//             </li>
//             <li className="flex items-center space-x-2">
//               <Send className="text-blue-400" size={18} />
//               <span>support@yourcargo.com</span>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* Bottom Section */}
//       <div className="bg-gray-800 text-center py-4 text-sm border-t border-gray-700">
//         © {new Date().getFullYear()} Your Cargo Logistics. All rights reserved.
//       </div>

//       {/* Floating Button */}
//       <div className="fixed bottom-6 right-6">
//         <button className="bg-red-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-500 transition">
//           Track Package
//         </button>
//       </div>
//     </footer>
//   );
// }












// "use client";
// import { useState } from "react";
// import { Facebook, Instagram, Mail, MapPin, Phone, Send, X } from "lucide-react";

// export default function Footer() {
//   const [chatOpen, setChatOpen] = useState(false);

//   // Scroll to top function
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="bg-gray-900 text-gray-200 relative">
//       {/* Top Section */}
//       <div className="bg-blue-600 p-6 text-center">
//         <h2 className="text-2xl font-semibold">Get in touch with us</h2>
//         <button className="mt-4 border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-blue-600 transition">
//           Contact Us
//         </button>
//       </div>

//       {/* Middle Section */}
//       <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
//         {/* Quick Links */}
//         <div>
//           <h3 className="text-lg font-bold mb-4">Quick Links</h3>
//           <ul className="space-y-2">
//             <li><a href="#" className="hover:text-blue-400">Testimonials</a></li>
//             <li><a href="#" className="hover:text-blue-400">Blogs</a></li>
//             <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
//             <li><a href="#" className="hover:text-blue-400">FAQ</a></li>
//             <li><a href="#" className="hover:text-blue-400">T&amp;C</a></li>
//           </ul>

//           {/* Social Icons */}
//           <div className="flex space-x-4 mt-6">
//             <a href="#" className="bg-blue-600 p-2 rounded-full hover:bg-blue-500">
//               <Facebook size={20} />
//             </a>
//             <a href="#" className="bg-blue-600 p-2 rounded-full hover:bg-blue-500">
//               <Instagram size={20} />
//             </a>
//             <a href="mailto:info@yourcargo.com" className="bg-blue-600 p-2 rounded-full hover:bg-blue-500">
//               <Mail size={20} />
//             </a>
//           </div>
//         </div>

//         {/* Head Office */}
//         <div>
//           <h3 className="text-lg font-bold mb-4">Head Office</h3>
//           <ul className="space-y-3">
//             <li className="flex items-start space-x-2">
//               <MapPin className="text-blue-400" size={18} />
//               <span>King Saud Street, P.O.Box 12345, Riyadh – 11564</span>
//             </li>
//             <li className="flex items-center space-x-2">
//               <Phone className="text-blue-400" size={18} />
//               <span>+966 11 123 4567</span>
//             </li>
//             <li className="flex items-center space-x-2">
//               <Send className="text-blue-400" size={18} />
//               <span>support@yourcargo.com</span>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* Bottom Section */}
//       <div className="bg-gray-800 text-center py-6 text-sm border-t border-gray-700 relative">
//         {/* Track Package & Scroll Top Buttons */}
//         <div className="flex flex-col items-center space-y-3 mb-4">
//           <button className="bg-red-600 text-white px-6 py-2 rounded-full shadow-lg hover:bg-red-500 transition">
//             Track Package
//           </button>
//           <button
//             onClick={scrollToTop}
//             className="bg-blue-600 text-white px-6 py-2 rounded-full shadow-lg hover:bg-blue-500 transition"
//           >
//             ⬆ Scroll to Top
//           </button>
//         </div>

//         {/* All Rights Reserved */}
//         <p>© {new Date().getFullYear()} ABC Cargo Logistics. All rights reserved.</p>
//       </div>

//       {/* Floating Chat Button */}
//       <div className="fixed bottom-6 right-6">
//         {chatOpen ? (
//           <div className="bg-white text-gray-800 rounded-lg shadow-lg p-4 w-56 relative">
//             <button
//               onClick={() => setChatOpen(false)}
//               className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
//             >
//               <X size={18} />
//             </button>
//             <h4 className="font-semibold mb-3">Contact Us</h4>
//             <ul className="space-y-2">
//               <li>
//                 <a href="https://wa.me/966123456789" className="block px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
//                   WhatsApp
//                 </a>
//               </li>
//               <li>
//                 <a href="mailto:support@yourcargo.com" className="block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
//                   Email
//                 </a>
//               </li>
//               <li>
//                 <a href="tel:+96611234567" className="block px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800">
//                   Call
//                 </a>
//               </li>
//             </ul>
//           </div>
//         ) : (
//           <button
//             onClick={() => setChatOpen(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-500 transition"
//           >
//             💬 Message
//           </button>
//         )}
//       </div>
//     </footer>
//   );
// }





// import React, { useState } from "react";

// const Footer: React.FC = () => {
//   const [showContactOptions, setShowContactOptions] = useState(false);

//   // Scroll to top function
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="bg-gray-950 text-gray-300 pt-12">
//       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
//         {/* Quick Links */}
//         <div>
//           <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
//           <ul className="space-y-2">
//             <li><a href="#" className="hover:text-blue-400">Testimonials</a></li>
//             <li><a href="#" className="hover:text-blue-400">Blogs</a></li>
//             <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
//             <li><a href="#" className="hover:text-blue-400">FAQ</a></li>
//             <li><a href="#" className="hover:text-blue-400">T&C</a></li>
//           </ul>
//           <div className="flex space-x-4 mt-5">
//             <a href="#"><i className="fab fa-facebook text-2xl hover:text-blue-400"></i></a>
//             <a href="#"><i className="fab fa-instagram text-2xl hover:text-blue-400"></i></a>
//             <a href="#"><i className="fas fa-envelope text-2xl hover:text-blue-400"></i></a>
//           </div>
//         </div>

//         {/* Head Office */}
//         <div>
//           <h3 className="text-xl font-semibold text-white mb-4">Head Office</h3>
//           <p className="mb-2">📍 King Saud Street, P.O.Box 63007, Dammam – 31516.</p>
//           <p className="mb-2">📞 +966 13 832 6868</p>
//           <p className="mb-2">✉️ sales@bplcargo.com</p>
//         </div>

//         {/* Contact Section */}
//         <div>
//           <h3 className="text-xl font-semibold text-white mb-4">Get in Touch</h3>
//           <button className="bg-blue-600 px-5 py-2 rounded-lg text-white hover:bg-blue-700 transition">
//             Contact Us
//           </button>

//           {/* Message Toggle */}
//           <div className="mt-6 relative">
//             <button
//               onClick={() => setShowContactOptions(!showContactOptions)}
//               className="bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700 transition"
//             >
//               💬 Message
//             </button>

//             {/* Dropdown */}
//             {showContactOptions && (
//               <div className="absolute mt-3 right-0 bg-white text-black shadow-xl rounded-lg w-56 p-4">
//                 <button
//                   onClick={() => setShowContactOptions(false)}
//                   className="absolute top-2 right-2 text-gray-600 hover:text-red-600"
//                 >
//                   ❌
//                 </button>
//                 <ul className="space-y-3 mt-5">
//                   <li>
//                     <a href="https://wa.me/966138326868" className="block hover:text-green-600">
//                       WhatsApp
//                     </a>
//                   </li>
//                   <li>
//                     <a href="mailto:sales@bplcargo.com" className="block hover:text-blue-600">
//                       Email
//                     </a>
//                   </li>
//                   <li>
//                     <a href="tel:+966138326868" className="block hover:text-orange-600">
//                       Call
//                     </a>
//                   </li>
//                 </ul>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Track Package + Scroll to Top Row */}
//       <div className="mt-10 border-t border-gray-700 py-6 flex flex-col md:flex-row items-center justify-between px-6">
//         <p>©2023 Cargo Website. All rights reserved.</p>

//         <div className="flex space-x-4 mt-4 md:mt-0">
//           <button className="bg-red-600 px-5 py-2 rounded-lg text-white hover:bg-red-700 transition">
//             Track Package
//           </button>
//           <button
//             onClick={scrollToTop}
//             className="bg-orange-500 px-5 py-2 rounded-lg text-white hover:bg-orange-600 transition"
//           >
//             ⬆ Scroll to Top
//           </button>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



// "use client";
// import React, { useState, useEffect } from "react";
// import {
//   FaWhatsapp,
//   FaEnvelope,
//   FaPhone,
//   FaTimes,
//   FaArrowUp,
// } from "react-icons/fa";

// const Footer: React.FC = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showScroll, setShowScroll] = useState(false);

//   // Scroll button show/hide
//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScroll(window.scrollY > 200);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Scroll to top function
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <footer className="bg-gray-900 text-gray-200 relative">
//       {/* Top Section */}
//       <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
//         <div>
//           <h2 className="text-xl font-semibold mb-4 text-white">Quick Links</h2>
//           <ul className="space-y-2 text-gray-400">
//             <li><a href="#" className="hover:text-white">Home</a></li>
//             <li><a href="#" className="hover:text-white">About Us</a></li>
//             <li><a href="#" className="hover:text-white">Services</a></li>
//             <li><a href="#" className="hover:text-white">Contact</a></li>
//           </ul>
//         </div>

//         <div>
//           <h2 className="text-xl font-semibold mb-4 text-white">Head Office</h2>
//           <p className="text-gray-400">123 Main Street</p>
//           <p className="text-gray-400">Karachi, Pakistan</p>
//           <p className="text-gray-400">Phone: +92 300 1234567</p>
//           <p className="text-gray-400">Email: info@cargo.com</p>
//         </div>

//         <div>
//           <h2 className="text-xl font-semibold mb-4 text-white">Our Services</h2>
//           <ul className="space-y-2 text-gray-400">
//             <li><a href="/air-freight" className="hover:text-white">Air Freight</a></li>
//             <li><a href="/ocean-freight" className="hover:text-white">Ocean Freight</a></li>
//             <li><a href="/logistics" className="hover:text-white">Logistics Solutions</a></li>
//             <li><a href="/track" className="hover:text-white">Track Packages</a></li>
//           </ul>
//         </div>
//       </div>

//       {/* Bottom Section */}
//       <div className="border-t border-gray-700 py-6 text-center text-gray-400">
//         <p>© {new Date().getFullYear()} Cargo & Logistics. All rights reserved.</p>
//       </div>

//       {/* Floating Contact Menu */}
//       <div className="fixed bottom-24 right-6 flex flex-col items-center space-y-3 z-50">
//         {menuOpen && (
//           <div className="flex flex-col items-center space-y-3 mb-2">
//             <a
//               href="https://wa.me/923001234567"
//               target="_blank"
//               className="bg-green-500 p-3 rounded-full shadow-lg hover:bg-green-600 transition"
//             >
//               <FaWhatsapp className="text-white text-xl" />
//             </a>
//             <a
//               href="mailto:info@cargo.com"
//               className="bg-blue-400 p-3 rounded-full shadow-lg hover:bg-blue-500 transition"
//             >
//               <FaEnvelope className="text-white text-xl" />
//             </a>
//             <a
//               href="tel:+923001234567"
//               className="bg-blue-600 p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
//             >
//               <FaPhone className="text-white text-xl" />
//             </a>
//             <button
//               onClick={() => setMenuOpen(false)}
//               className="bg-red-500 p-3 rounded-full shadow-lg hover:bg-red-600 transition"
//             >
//               <FaTimes className="text-white text-xl" />
//             </button>
//           </div>
//         )}

//         {/* Main Floating Button */}
//         {!menuOpen && (
//           <button
//             onClick={() => setMenuOpen(true)}
//             className="bg-orange-500 p-4 rounded-full shadow-lg hover:bg-orange-600 transition"
//           >
//             +
//           </button>
//         )}
//       </div>

//       {/* Scroll to Top Button */}
//       {showScroll && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-6 right-6 bg-gray-700 hover:bg-gray-800 text-white p-3 rounded-full shadow-lg transition z-50"
//         >
//           <FaArrowUp />
//         </button>
//       )}
//     </footer>
//   );
// };

// export default Footer;






"use client";
import React from "react";
import { useState } from "react";
import { FaWhatsapp, FaEnvelope, FaPhone, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const [showContact, setShowContact] = useState(false);
  const [showTracking, setShowTracking] = useState(false);

  // Scroll-to-top function
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0B1E39] text-white px-6 py-10 relative">
      {/* Top Section */}
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">CargoLogix</h2>
          <p className="text-sm text-gray-300">
            Reliable cargo & logistics services around the globe. Fast, secure,
            and trustworthy shipping solutions.
          </p>
        </div>

        {/* Our Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Our Services</h3>
          <ul className="space-y-2">
            {["Air Freight", "Ocean Freight", "Road Transport", "Warehousing"].map(
              (service, i) => (
                <li key={i}>
                  <button className="text-gray-300 hover:text-green-400 transition">
                    {service}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {["About Us", "Contact Us", "Careers", "Privacy Policy"].map(
              (link, i) => (
                <li key={i}>
                  <button className="text-gray-300 hover:text-green-400 transition">
                    {link}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-300">123 Logistics Avenue</p>
          <p className="text-gray-300">Karachi, Pakistan</p>
          <p className="text-gray-300">+92 300 1234567</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-10 flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto gap-4">
        {/* Contact Toggle */}
        <div className="relative">
          <button
            onClick={() => setShowContact(!showContact)}
            className="bg-green-500 px-5 py-2 rounded-lg font-medium hover:bg-green-600 transition"
          >
            Contact
          </button>

          {showContact && (
            <div className="absolute bottom-14 left-0 bg-white text-black p-4 rounded-lg shadow-lg w-48">
              <button className="flex items-center gap-2 w-full hover:text-green-600">
                <FaWhatsapp className="text-green-500" /> WhatsApp
              </button>
              <button className="flex items-center gap-2 w-full mt-2 hover:text-blue-600">
                <FaEnvelope className="text-blue-500" /> Email
              </button>
              <button className="flex items-center gap-2 w-full mt-2 hover:text-red-600">
                <FaPhone className="text-red-500" /> Call
              </button>
              <button
                onClick={() => setShowContact(false)}
                className="absolute top-1 right-2 text-gray-500 hover:text-black"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Track Package Button */}
        <div>
          <button
            onClick={() => setShowTracking(true)}
            className="bg-blue-500 px-5 py-2 rounded-lg font-medium hover:bg-blue-600 transition"
          >
            Track Package
          </button>
        </div>

        {/* Scroll to Top */}
        <div>
          <button
            onClick={scrollToTop}
            className="bg-gray-700 p-3 rounded-full hover:bg-gray-600 transition"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>

      {/* Track Package Modal */}
      {showTracking && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 relative">
            <h2 className="text-xl font-bold mb-2 text-[#0B1E39]">Tracking</h2>

            {/* Invoice Label */}
            <p className="text-sm text-gray-600 mb-2">
              Enter your Invoice Number:
            </p>

            <input
              type="text"
              placeholder="e.g. INV-123456"
              className="w-full border px-3 py-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              Track Package
            </button>

            <button
              onClick={() => setShowTracking(false)}
              className="absolute top-2 right-3 text-gray-600 hover:text-black"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} CargoLogix. All rights reserved.
      </div>
    </footer>
  );
}
