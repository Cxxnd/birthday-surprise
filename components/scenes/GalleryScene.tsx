// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import NebulaBackground from "@/components/NebulaBackground";
// import MemoryFrame from "@/components/MemoryFrame";
// import { content, GalleryCategory } from "@/lib/content";

// const PAGE_SIZE = 6;

// export default function GalleryScene({ onNext }: { onNext: () => void }) {
//   const [active, setActive] = useState<GalleryCategory>("Semua");
//   const [visible, setVisible] = useState(PAGE_SIZE);

//   const filtered =
//     active === "Semua"
//       ? content.gallery.items
//       : content.gallery.items.filter((it) => it.categories.includes(active));

//   return (
//     <div className="scene !justify-start pt-24 pb-16">
//       <NebulaBackground starCount={30} />

//       <h2 className="font-display text-3xl heading-gradient mb-8 text-center">Galeri</h2>

//       <div className="mb-10 flex flex-wrap justify-center gap-2">
//         {content.gallery.categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => {
//               setActive(cat);
//               setVisible(PAGE_SIZE);
//             }}
//             className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
//               active === cat
//                 ? "bg-blush-500 text-white"
//                 : "bg-white/5 text-white/60 hover:bg-white/10"
//             }`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       <div className="grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
//         <AnimatePresence mode="popLayout">
//           {filtered.slice(0, visible).map((item, i) => (
//             <motion.div
//               key={item.caption + i}
//               layout
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.35 }}
//             >
//               <MemoryFrame src={item.image} alt={item.caption} caption={item.caption} />
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </div>

//       {visible < filtered.length && (
//         <button
//           onClick={() => setVisible((v) => v + PAGE_SIZE)}
//           className="mt-8 rounded-full border border-white/15 px-5 py-2 text-sm text-white/70 hover:bg-white/5"
//         >
//           Lihat Lebih Banyak ⌄
//         </button>
//       )}

//       <button onClick={onNext} className="btn-primary mt-12">
//         Lanjutkan <span aria-hidden>→</span>
//       </button>
//     </div>
//   );
// }
