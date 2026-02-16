// export default function TestScroll() {
//   return (
//     <div className="space-y-96">
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//       <div className="h-50 bg-red-200">Section 1</div>
//       <div className="h-50 bg-blue-200">Section 2</div>
//       <div className="h-50 bg-green-200">Section 3</div>
//     </div>
//   );
// }
'use client';

import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function ScrollComparison() {
  const [lenisEnabled, setLenisEnabled] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);
  const [fpsData, setFpsData] = useState<number[]>([]);
  const lastRef = useRef(performance.now());

  useEffect(() => {
    lenisRef.current?.destroy();

    if (lenisEnabled) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        wheelMultiplier: 1,
        touchMultiplier: 2,
        lerp: 0.08,
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }, [lenisEnabled]);

  // Track FPS
  useEffect(() => {
    function step(time: number) {
      const delta = time - lastRef.current;
      lastRef.current = time;
      const fps = 1000 / delta;
      setFpsData((prev) => [...prev.slice(-99), fps]); // keep last 100 frames
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, []);

  const chartData = {
    labels: fpsData.map((_, i) => i),
    datasets: [
      {
        label: 'FPS',
        data: fpsData,
        borderColor: 'rgb(255,99,132)',
        backgroundColor: 'rgba(255,99,132,0.2)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    animation: { duration: 0 },
    scales: {
      y: { min: 0, max: 200 },
      x: { display: false },
    },
  };

  const sections = Array.from({ length: 6 }).map((_, i) => (
    <div
      key={i}
      className="h-[80vh] rounded-3xl bg-white/70 shadow-lg flex items-center justify-center text-2xl font-bold text-gray-800"
    >
      Section {i + 1}
    </div>
  ));

  return (
    <div className="relative w-full h-screen flex flex-col overflow-hidden">
      <div className="fixed top-5 left-5 z-50">
        <button
          onClick={() => setLenisEnabled(!lenisEnabled)}
          className="px-4 py-2 bg-white rounded-xl shadow hover:bg-gray-100 transition"
        >
          Toggle Smooth Scroll ({lenisEnabled ? 'ON' : 'OFF'})
        </button>
      </div>

      <div className="fixed bottom-5 left-5 w-[300px] h-[120px] bg-white/80 rounded-xl p-3 shadow-lg ">
        <Line data={chartData} options={chartOptions} />
      </div>

      <div className="flex w-full h-full overflow-hidden">
        {/* Left: Normal Scroll */}
        <div className="flex-1 h-full overflow-y-auto">
          <h2 className="text-center mt-10 text-xl font-bold">Normal Scroll</h2>
          {sections}
        </div>

        {/* Right: Smooth Scroll */}
        <div className="flex-1 h-full overflow-y-auto">
          <h2 className="text-center mt-10 text-xl font-bold">S Scroll</h2>
          {sections}
        </div>
      </div>
    </div>
  );
}
