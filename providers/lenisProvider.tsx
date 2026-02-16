// 'use client';

// import React, { useEffect, ReactNode } from 'react';
// import Lenis from 'lenis';

// interface LenisProviderProps {
//   children: ReactNode;
// }

// const LenisProvider: React.FC<LenisProviderProps> = ({ children }) => {
//   useEffect(() => {
// const lenis = new Lenis({
//   duration: 1.2,
//   easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
// });
//     function raf(time: number) {
//       lenis.raf(time);
//       requestAnimationFrame(raf);
//     }

//     requestAnimationFrame(raf);

//     return () => {
//       lenis.destroy();
//     };
//   }, []);

//   return <>{children}</>;
// };

// export default LenisProvider;

'use client';

import { useEffect, ReactNode } from 'react';
import Lenis from 'lenis';

interface LenisProviderProps {
  children: ReactNode;
}



export default function LenisProvider({ children }: LenisProviderProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 3.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 9), // easing function
      orientation: 'vertical',     // scroll direction
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,          // mouse wheel sensitivity
      touchMultiplier: 2,          // touch scroll sensitivity
      infinite: false,             // allow infinite scroll
      lerp: 0.04,                  // controls smoothness
    });
console.log(lenis); // Check lenis instance
console.log(lenis.options); // Confirm options applied

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return <>{children}</>;
}
