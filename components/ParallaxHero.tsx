'use client';

import { motion, useScroll, useTransform } from 'motion/react';

export default function ParallaxHero() {
  const { scrollY } = useScroll();

  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-[80vh] overflow-hidden bg-black text-white flex items-center justify-center">

<motion.img
  src="/images/Mobiles-Accessories.webp"
  className="absolute inset-0 w-full h-full object-cover"
  style={{ y, opacity }}
/>

{/* Dark overlay */}
<div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 text-center">
        <h1 className="text-5xl font-bold mb-4 text-red-400 ">
          Premium Accessories
        </h1>
        <p className="text-lg text-red-400 font-semibold">
          Unbeatable Prices.
        </p>
      </div>
    </section>
  );
}
