// 'use client';

// import { motion, useScroll, useTransform } from 'motion/react';
// import { useRef } from 'react';
// import { useParams } from 'next/navigation';
// import { products } from '@/data/products';

// export default function ProductStory() {
//   const ref = useRef<HTMLElement>(null);
// const params = useParams();

//   const idParam = Array.isArray(params.id) ? params.id[0] : params.id;

//   // Convert to number safely
//   const id = idParam ? parseInt(idParam, 10) : 1;
// const product = products.find((p) => p.id === id);

//   if (!product) alert("Product not found");

//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ['start start', 'end end'],
//   });

//   // Scroll-driven opacity for text layers
//   const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
//   const opacity2 = useTransform(scrollYProgress, [0.2, 0.4], [1, 0]);
//   const opacity3 = useTransform(scrollYProgress, [0.4, 0.6], [1, 0]);
//   const opacity4 = useTransform(scrollYProgress, [0.6, 0.8], [1, 0]);

//   // Image scale
//   const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1.1]);

//   return (
//     <section ref={ref} className="relative h-screen bg-black text-white">
//       {/* Sticky product */}
//       <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
//         {/* Product Image */}
//         <motion.img
//           src={product.image}
//           alt={product.title}
//           className="w-[400px] object-contain rounded-xl shadow-2xl"
//           layoutId={`product-image-${product.id}`} // smooth cinematic transition
//           style={{ scale }}
//         />

//         {/* Text layers */}
//         <motion.div style={{ opacity: opacity1 }} className="absolute text-center top-1/4">
//           <h2 className="text-4xl font-bold">{product.title}</h2>
//           <p className="text-gray-400 mt-2">{product.badge || 'Premium Product'}</p>
//         </motion.div>

//         <motion.div style={{ opacity: opacity2 }} className="absolute text-center top-1/3">
//           <h2 className="text-3xl font-semibold">Silent Performance</h2>
//           <p className="text-gray-400 mt-1">Ultra-quiet operation</p>
//         </motion.div>

//         <motion.div style={{ opacity: opacity3 }} className="absolute text-center top-1/2">
//           <h2 className="text-3xl font-semibold">Energy Efficient</h2>
//           <p className="text-gray-400 mt-1">Saves up to 60% electricity</p>
//         </motion.div>

//         <motion.div style={{ opacity: opacity4 }} className="absolute text-center bottom-1/4">
//           <h2 className="text-3xl font-semibold">Modern Design</h2>
//           <p className="text-gray-400 mt-1">Minimal, elegant, and durable</p>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


// 'use client';

// import { motion, useScroll, useTransform } from 'motion/react';
// import { useRef } from 'react';
// import { useParams } from 'next/navigation';
// import { products } from '@/data/products';
// import { Product } from '@/types/types';

// export default function ProductStory() {
//   const params = useParams();
//   const ref = useRef<HTMLDivElement | null>(null);

//   // Ensure we always get a single string or undefined
//   const idParam = Array.isArray(params.id) ? params.id[0] : params.id;

//   // Convert to number safely
//   const id = idParam ? parseInt(idParam, 10) : undefined;
  
//   // Correct product lookup
//   const product: Product | undefined = products.find((p) => p.id === id);

//   if (!product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-xl text-gray-600">
//         Product not found
//       </div>
//     );
//   }

//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ['start start', 'end end'],
//   });

//   // Product scaling and movement
//   const productScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);
//   const productY = useTransform(scrollYProgress, [0, 1], [50, -100]);
//   const productOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0.3]);

//   // Background blur scale
//   const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
//   const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.15, 0.1]);

//   // Text sections with proper ranges (non-overlapping)
//   const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
//   const text1Y = useTransform(scrollYProgress, [0, 0.25], [30, -30]);

//   const text2Opacity = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
//   const text2Y = useTransform(scrollYProgress, [0.25, 0.45], [30, -30]);
 
//   const text3Opacity = useTransform(scrollYProgress, [0.45, 0.5, 0.6, 0.65], [0, 1, 1, 0]);
//   const text3Y = useTransform(scrollYProgress, [0.45, 0.65], [30, -30]);

//   const text4Opacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
//   const text4Y = useTransform(scrollYProgress, [0.65, 0.85], [30, -30]);

//   return (
//     <section ref={ref} className="relative min-h-[300vh] bg-black text-white overflow-hidden">
//       {/* Background image with blur */}
//       <motion.div 
//         className="fixed inset-0 w-full h-full"
//         style={{ 
//           scale: bgScale,
//           opacity: bgOpacity
//         }}
//       >
//         <img
//           src={product.image}
//           alt={product.title}
//           className="w-full h-full object-cover blur-3xl"
//         />
//       </motion.div>

//       {/* Dark overlay */}
//       <div className="fixed inset-0 bg-black/60" />

//       {/* Sticky container for product and text */}
//       <div className="sticky top-0 h-screen flex items-center justify-center">
//         {/* Product image */}
//         <motion.div
//           className="relative z-20"
//           style={{
//             scale: productScale,
//             y: productY,
//             opacity: productOpacity,
//           }}
//         >
//           <img
//             src={'https://picsum.photos/id/1/300/200'}
//             // src={product.image}
//             alt={product.title}
//             className="w-[300px] md:w-[450px] lg:w-[550px] object-contain rounded-3xl shadow-2xl"
//           />
//           {/* Subtle glow effect */}
//           <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent rounded-3xl blur-xl -z-10" />
//         </motion.div>

//         {/* Text overlay 1 - Product Title */}
//         <motion.div
//           className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
//           style={{
//             opacity: text1Opacity,
//             y: text1Y,
//           }}
//         >
//           <div className="text-center max-w-2xl px-6">
//             <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
//               {product.title}
//             </h2>
//             <p className="text-gray-300 text-xl md:text-2xl">
//               Ultra-quiet, powerful, and elegant
//             </p>
//           </div>
//         </motion.div>

//         {/* Text overlay 2 - Silent Performance */}
//         <motion.div
//           className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
//           style={{
//             opacity: text2Opacity,
//             y: text2Y,
//           }}
//         >
//           <div className="text-center max-w-2xl px-6">
//             <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
//               Silent Performance
//             </h2>
//             <p className="text-gray-300 text-xl md:text-2xl">
//               Engineered for smooth airflow
//             </p>
//           </div>
//         </motion.div>

//         {/* Text overlay 3 - Energy Efficiency */}
//         <motion.div
//           className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
//           style={{
//             opacity: text3Opacity,
//             y: text3Y,
//           }}
//         >
//           <div className="text-center max-w-2xl px-6">
//             <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
//               Energy Efficiency
//             </h2>
//             <p className="text-gray-300 text-xl md:text-2xl">
//               Save up to 60% on electricity
//             </p>
//           </div>
//         </motion.div>

//         {/* Text overlay 4 - Modern Design */}
//         <motion.div
//           className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
//           style={{
//             opacity: text4Opacity,
//             y: text4Y,
//           }}
//         >
//           <div className="text-center max-w-2xl px-6">
//             <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
//               Modern Design
//             </h2>
//             <p className="text-gray-300 text-xl md:text-2xl">
//               Minimal, durable, and stylish
//             </p>
//           </div>
//         </motion.div>

//         {/* Scroll indicator (only visible at start) */}
//         <motion.div
//           className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
//           style={{
//             opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0])
//           }}
//         >
//           <div className="flex flex-col items-center gap-2 text-gray-400">
//             <span className="text-sm">Scroll to explore</span>
//             <motion.div
//               animate={{ y: [0, 10, 0] }}
//               transition={{ duration: 1.5, repeat: Infinity }}
//               className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2"
//             >
//               <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>

//       {/* Bottom section with product details */}
//       <div className="relative mt-[100vh] px-6 md:px-20 py-24 bg-gradient-to-b from-gray-900 to-black">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="max-w-4xl mx-auto text-center"
//         >
//           <h3 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//             {product.title}
//           </h3>
//           <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8">
//             {product.description ||
//               'Premium product with exceptional quality and attention to detail. Designed to perfection with cutting-edge technology and superior craftsmanship.'}
//           </p>
//           <p className="text-red-500 font-bold text-3xl md:text-4xl mb-12">{product.price}</p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//             <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700">
//               <div className="text-red-500 text-3xl mb-2">⚡</div>
//               <h4 className="font-semibold text-lg mb-2">Fast Performance</h4>
//               <p className="text-gray-400 text-sm">Lightning-quick response time</p>
//             </div>
//             <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700">
//               <div className="text-red-500 text-3xl mb-2">🔇</div>
//               <h4 className="font-semibold text-lg mb-2">Silent Operation</h4>
//               <p className="text-gray-400 text-sm">Whisper-quiet technology</p>
//             </div>
//             <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700">
//               <div className="text-red-500 text-3xl mb-2">💎</div>
//               <h4 className="font-semibold text-lg mb-2">Premium Build</h4>
//               <p className="text-gray-400 text-sm">Crafted with excellence</p>
//             </div>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.3, duration: 0.8 }}
//           className="flex flex-col sm:flex-row justify-center gap-6 mt-10"
//         >
//           <motion.button 
//             className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all text-lg font-semibold"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             Add to Cart
//           </motion.button>
//           <motion.button 
//             className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-xl hover:bg-red-600 hover:text-white transition-all text-lg font-semibold"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             Buy Now
//           </motion.button>
//         </motion.div>

//         {/* Additional product info */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.5, duration: 1 }}
//           className="max-w-4xl mx-auto mt-20 pt-20 border-t border-gray-800"
//         >
//           <h4 className="text-2xl font-bold mb-8 text-center">Technical Specifications</h4>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
//             <div className="flex justify-between py-3 border-b border-gray-800">
//               <span className="text-gray-400">Category</span>
//               <span className="font-semibold">Mobile Accessories</span>
//             </div>
//             {/* <div className="flex justify-between py-3 border-b border-gray-800">
//               <span className="text-gray-400">Rating</span>
//               <span className="font-semibold">⭐ {product.rating || 5}.0</span>
//             </div> */}
//             <div className="flex justify-between py-3 border-b border-gray-800">
//               <span className="text-gray-400">Warranty</span>
//               <span className="font-semibold">2 Years</span>
//             </div>
//             <div className="flex justify-between py-3 border-b border-gray-800">
//               <span className="text-gray-400">Shipping</span>
//               <span className="font-semibold">Free Worldwide</span>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

'use client';

import { motion } from 'motion/react';
import { useParams } from 'next/navigation';
import { products } from '@/data/products';
import { Product } from '@/types/types';
import { ArrowLeft, ShoppingCart, Heart, Star, Check, Truck, Shield, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function ProductShowcase() {
  const params = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Get product ID
  const idParam = Array.isArray(params.id) ? params.id[0] : params.id;
  const id = idParam ? parseInt(idParam, 10) : undefined;
  const product: Product | undefined = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-xl text-gray-600 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-600 text-white px-8 py-3 rounded-full hover:bg-red-700 transition-colors"
            >
              Back to Home
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  // Generate multiple product images (for gallery effect)
  const productImages = [
    // product.image,
    // product.image,
    // product.image,
    // product.image
    ...product.images
  ];

  const features = [
    {
      icon: <Check className="w-5 h-5" />,
      title: "Premium Quality",
      description: "Crafted with attention to detail"
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: "Top Rated",
      description: "Loved by thousands of customers"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "2 Year Warranty",
      description: "Protected against defects"
    },
    {
      icon: <Truck className="w-5 h-5" />,
      title: "Free Shipping",
      description: "On orders over $50"
    }
  ];

  const specifications = [
    { label: "Category", value: "Mobile Accessories" },
    { label: "Brand", value: "MobileHub" },
    { label: "Material", value: "Premium Grade" },
    { label: "Weight", value: "Lightweight" },
    { label: "Compatibility", value: "Universal" },
    { label: "Warranty", value: "7 days" }
  ];

  const handleBuyNow = () => {
    window.open ( `https://wa.me/+923154104696?text=Hi%20I%27m%20Interested%20in%20${quantity }x%20${product.title}`);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <motion.button
                whileHover={{ x: -5 }}
                className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back to Shop</span>
              </motion.button>
            </Link>
            
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 hover:bg-red-50 rounded-full transition-colors"
              >
                <Heart className="w-6 h-6 text-gray-700 hover:text-red-600" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 hover:bg-red-50 rounded-full transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-red-600" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* Left Side - Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Main Image */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-red-50 to-white shadow-2xl">
              <motion.img
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                src={productImages[selectedImage]}
                alt={product.title}
                className="w-full h-full object-contain p-8"
              />
              
              {/* Floating Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg"
              >
                New Arrival
              </motion.div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {productImages.map((img, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? 'border-red-600 shadow-lg'
                      : 'border-gray-200 hover:border-red-300'
                  }`}
                >
                  <Image
                    width={100}
                    height={100}
                    src={img}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-contain p-2 bg-gray-50"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Product Title & Rating */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 mb-4"
              >
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-gray-600 font-medium">(128 reviews)</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
              >
                {product.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-gray-600 text-lg leading-relaxed"
              >
                {product.description || 
                  "Experience premium quality with this exceptional mobile accessory. Designed with precision and crafted for perfection, this product combines style, functionality, and durability to enhance your mobile experience."}
              </motion.p>
            </div>

            {/* Price */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-baseline gap-4"
            >
              <span className="text-5xl font-bold text-red-600">{product.price}</span>
              <span className="text-2xl text-gray-400 line-through">$129.99</span>
              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                Save 23%
              </span>
            </motion.div>

            {/* Quantity Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-6"
            >
              <span className="text-gray-700 font-medium">Quantity:</span>
              <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-red-50 transition-colors font-bold text-gray-700"
                >
                  -
                </motion.button>
                <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-red-50 transition-colors font-bold text-gray-700"
                >
                  +
                </motion.button>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={handleBuyNow}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
              <Image
                width={24}
                height={24}
                alt="whatsapp"
                src="/whatsapp.svg"
                className="w-6 h-6 mr-2"
              />
                Buy
              </motion.button>
              
              {/* <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
              >
                Buy Now
              </motion.button> */}
            </motion.div>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-200"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-red-50 transition-colors group"
                >
                  <div className="bg-white p-2 rounded-lg text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors shadow-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Product Highlights Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-900">
            Product <span className="text-red-600">Highlights</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Premium Materials",
                description: "Constructed with high-quality materials that ensure durability and longevity.",
                icon: "💎"
              },
              {
                title: "Smart Technology",
                description: "Advanced features that make your life easier and more convenient.",
                icon: "⚡"
              },
              {
                title: "Elegant Design",
                description: "Minimalist aesthetic that complements any style and environment.",
                icon: "✨"
              }
            ].map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              >
                <div className="text-5xl mb-4">{highlight.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{highlight.title}</h3>
                <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 mb-20"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-gray-900">
            Technical <span className="text-red-600">Specifications</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specifications.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex justify-between items-center py-4 border-b border-gray-200 hover:border-red-300 transition-colors"
              >
                <span className="text-gray-600 font-medium">{spec.label}</span>
                <span className="text-gray-900 font-semibold">{spec.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Customer Reviews Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-900">
            Customer <span className="text-red-600">Reviews</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah M.", rating: 5, comment: "Absolutely love this product! Quality is outstanding." },
              { name: "John D.", rating: 5, comment: "Best purchase I've made. Highly recommend!" },
              { name: "Emily R.", rating: 5, comment: "Exceeded my expectations. Worth every penny!" }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-6 rounded-2xl shadow-lg"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{review.comment}"</p>
                <p className="text-gray-900 font-semibold">— {review.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}