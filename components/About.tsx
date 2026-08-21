// "use client";

// import { motion } from "framer-motion";
// import { FaGraduationCap, FaLaptopCode, FaBriefcase, FaLocationDot } from "react-icons/fa6";

// const cards = [
//   {
//     icon: <FaGraduationCap className="text-3xl text-blue-500" />,
//     title: "Education",
//     value: "BCA Graduate",
//   },
//   {
//     icon: <FaLaptopCode className="text-3xl text-blue-500" />,
//     title: "Specialization",
//     value: "Frontend & MERN Stack",
//   },
//   {
//     icon: <FaBriefcase className="text-3xl text-blue-500" />,
//     title: "Experience",
//     value: "AI & ML Internship",
//   },
//   {
//     icon: <FaLocationDot className="text-3xl text-blue-500" />,
//     title: "Open To",
//     value: "UAE Opportunities",
//   },
// ];

// export default function About() {
//   return (
//     <section
//       id="about"
//       className="mx-auto max-w-7xl px-6 py-20"
//     >
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7 }}
//         viewport={{ once: true }}
//       >
//         <h2 className="text-4xl font-bold">
//           About Me
//         </h2>

//         <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
//          I'm a BCA graduate and Full Stack MERN Developer passionate about building modern, scalable web applications with React, Next.js, Node.js and MongoDB.
//         </p>
//       </motion.div>

//       <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//         {cards.map((card) => (
//           <motion.div
//             key={card.title}
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             viewport={{ once: true }}
//             className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500"
//           >
//             {card.icon}

//             <h3 className="mt-4 text-2xl font-semibold">
//               {card.title}
//             </h3>

//             <p className="mt-2 text-gray-400">
//               {card.value}
//             </p>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }