// "use client";

// import { motion } from "framer-motion";
// import NebulaBackground from "@/components/NebulaBackground";
// import MemoryFrame from "@/components/MemoryFrame";
// import { content } from "@/lib/content";

// export default function TimelineScene({ onNext }: { onNext: () => void }) {
//   return (
//     <div className="scene !justify-start pt-24 pb-16">
//       <NebulaBackground starCount={30} />

//       <h2 className="font-display text-3xl heading-gradient mb-14 text-center">
//         Perjalanan Kita
//       </h2>

//       <div className="relative w-full max-w-3xl">
//         <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-blush-500/60 via-blush-400/30 to-transparent sm:left-1/2" />

//         <div className="space-y-14">
//           {content.timeline.map((item, i) => {
//             const isRight = i % 2 === 1;
//             return (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.4 }}
//                 transition={{ duration: 0.6 }}
//                 className={`relative flex flex-col gap-4 pl-12 sm:grid sm:grid-cols-2 sm:gap-10 sm:pl-0 ${
//                   isRight ? "sm:[&>*:first-child]:order-2" : ""
//                 }`}
//               >
//                 <span className="absolute left-[10px] top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-blush-400 shadow-[0_0_12px_rgba(244,114,182,0.8)] sm:left-1/2" />

//                 <div className={isRight ? "sm:text-left sm:pl-10" : "sm:text-right sm:pr-10"}>
//                   <p className="text-xs uppercase tracking-widest text-blush-300/80 mb-1">
//                     {item.date}
//                   </p>
//                   <h3 className="font-display text-lg text-white mb-1">{item.title}</h3>
//                   <p className="text-sm text-white/55 leading-relaxed">{item.description}</p>
//                 </div>

//                 <div className={isRight ? "sm:pr-10" : "sm:pl-10"}>
//                   <MemoryFrame src={item.image} alt={item.title} aspect="aspect-[4/3]" />
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>

//       <button onClick={onNext} className="btn-primary mt-16">
//         Lanjutkan <span aria-hidden>→</span>
//       </button>
//     </div>
//   );
// }
