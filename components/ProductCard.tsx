// // 'use client';
// // import React from 'react';
// // import { motion } from 'framer-motion';
// // import { Card, CardContent } from "@/components/ui/card";
// // import { Badge } from "@/components/ui/badge";
// // import { Button } from "@/components/ui/button";
// // import { Star, Heart, ShoppingCart } from "lucide-react";

// // interface ProductCardProps {
// //   title: string;
// //   price: string;
// //   image: string;
// //   rating: number;
// //   badge?: string;
// // }

// // const ProductCard: React.FC<ProductCardProps> = ({ 
// //   title, 
// //   price, 
// //   image, 
// //   rating,
// //   badge 
// // }) => {
// //   const renderStars = () => {
// //     const stars = [];
// //     for (let i = 1; i <= 5; i++) {
// //       stars.push(
// //         <Star
// //           key={i}
// //           className={`w-4 h-4 ${i <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`}
// //         />
// //       );
// //     }
// //     return stars;
// //   };

// //   return (
// //     <motion.div
// //       className="cursor-pointer h-full"
// //       whileHover={{ 
// //         y: -10,
// //       }}
// //       whileTap={{ scale: 0.98 }}
// //       initial={{ opacity: 0, y: 30 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true }}
// //       transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
// //     >
// //       <Card className="bg-white rounded-2xl shadow-md overflow-hidden group border-0 transition-all duration-300 hover:shadow-2xl h-full w-1/4 flex flex-col">
// //         <div className="relative aspect-square overflow-hidden bg-gray-50">
// //           {/* {badge && (
// //             <Badge className="absolute top-4 left-4 z-10 bg-red-600 hover:bg-red-700 text-white border-0">
// //               {badge}
// //             </Badge>
// //           )} */}
// //           <img
// //             src={image}
// //             alt={title}
// //             className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
// //           />
// //           <motion.div 
// //             className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
// //           />
// //         </div>
        
// //         <CardContent className="p-6 pt-5 flex flex-col flex-grow">
// //           <h3 className="font-semibold text-gray-900 text-lg mb-3 line-clamp-2 min-h-[3.5rem]">{title}</h3>
          
// //           <div className="flex justify-between items-center mb-4">
// //             <span className="text-red-600 font-bold text-2xl">{price}</span>
// //             {/* <div className="flex gap-0.5">
// //               {renderStars()}
// //             </div> */}
// //           </div>
          
// //           <div className="mt-auto flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
// //             <Button 
// //               className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl"
// //               size="default"
// //             >
// //               <ShoppingCart className="w-4 h-4 mr-2" />
// //               Add to Cart
// //             </Button>
// //             <Button 
// //               variant="outline"
// //               size="icon"
// //               className="border-red-600 text-red-600 hover:bg-red-50 rounded-xl"
// //             >
// //               <Heart className="w-4 h-4" />
// //             </Button>
// //           </div>
// //         </CardContent>
// //       </Card>
// //     </motion.div>
// //   );
// // };

// // export default ProductCard;

// 'use client';
// import React from 'react';
// import { motion } from 'motion/react';
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Star, Heart, ShoppingCart } from "lucide-react";

// interface ProductCardProps {
//   title: string;
//   price: string;
//   image: string;
//   rating: number;
//   badge?: string;
// }

// const ProductCard: React.FC<ProductCardProps> = ({ 
//   title, 
//   price, 
//   image, 
//   rating,
//   badge 
// }) => {
//   const renderStars = () => {
//     const stars = [];
//     for (let i = 1; i <= 5; i++) {
//       stars.push(
//         <Star
//           key={i}
//           className={`w-4 h-4 ${
//                 i <= rating
//                   ? 'fill-yellow-400 text-yellow-400'
//                   : 'fill-gray-200 text-gray-200'
//               }`}
//         />
//       );
//     }
//     return stars;
//   };

//   return (
//     <motion.div
//       className="cursor-pointer h-full"
//       whileHover={{ y: -10 }}
//       whileTap={{ scale: 0.98 }}
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//     >
//       <Card className="relative  bg-white/80 backdrop-blur-md rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 h-full max-h-[400px] max-w-[250px] flex flex-col group">
        
//         {/* Image */}
//         <div className="relative aspect-square overflow-hidden">
//           {badge && (
//             <Badge className="absolute top-4 left-4 z-10 bg-red-600 text-white border-0 px-3 py-1 rounded-full shadow">
//               {badge}
//             </Badge>
//           )}

//           <img
//             src={image}
//             alt={title}
//             className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//           />

//           {/* gradient overlay */}
//           <motion.div
//             className="absolute inset-0 bg-linear-to-t from-black/30 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//           />

//           {/* wishlist floating button */}
//           <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
//             <Button
//               size="icon"
//               variant="secondary"
//               className="rounded-full bg-white/90 backdrop-blur shadow hover:bg-white"
//             >
//               <Heart className="w-4 h-4 text-red-600" />
//             </Button>
//           </div>
//         </div>

//         {/* Content */}
//         <CardContent className=" flex flex-col grow">
//           <h3 className="font-semibold text-gray-900 text-lg leading-snug line-clamp-2 min-h-[3.2rem]">
//             {title}
//           </h3>

//           {/* rating */}
//           {/* <div className="flex items-center gap-1 mt-2 mb-4">
//             {renderStars()}
//             <span className="text-sm text-gray-500 ml-1">
//               ({rating}.0)
//             </span>
//           </div> */}

//           {/* price + button */}
//           <div className="mt-auto">
//             <div className="flex items-center justify-between mb-4">
//               <span className="text-red-600 font-bold text-2xl tracking-tight">
//                 {price}
//               </span>
//             </div>

//             <Button
//               className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all"
//             >
//               <ShoppingCart className="w-4 h-4 mr-2" />
//               Add to Cart
//             </Button>
//           </div>
//         </CardContent>
//       </Card>
//     </motion.div>
//   );
// };

// export default ProductCard;



'use client';
import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { Card, CardContent,  } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Product } from "@/types/types"
import Image from 'next/image';


interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);

    x.set(offsetX * 0.1);
    y.set(offsetY * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const router = useRouter();
  const title = product.title.split(" ").slice(0, 3).join(" ");
  return (
    // <Link  href={`/products/${product.id}`} className="block h-full ">
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => {
        e.preventDefault();
        router.push(`/products/${product.id}`);
      }}
      className="h-full "
      >
      <Card className="rounded-lg border-2  hover:shadow-xl transition">
        <div className="h-56 bg-gray-100 flex items-center justify-center shadow-lg">
          <motion.img
            layoutId={`product-image-${product.id}`}
            src={product.image}
            alt={product.title}
            className="w-full h-full object-top object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          {/* <img src={product.image} className="h-40 object-contain" /> */}
        </div>

        <CardContent className="p-5">
          <h3 className="font-semibold">{product.title}</h3>
          <p className="">{product.price}</p>
            <Button
              onClick={(e) => {
                e.stopPropagation(); // prevents product card click
                window.open(
                  `https://wa.me/+923154104696?text=Hi%20I%27m%20interested%20in%20${title}`,
                  "_blank"
                );
              }}
              className="mt-4 w-full py-2 rounded-lg bg-red-600 text-white font-bold hover:bg-red-500 transition"
            >
              <Image
                width={24}
                height={24}
                alt="whatsapp"
                src="/whatsapp.svg"
                className="w-6 h-6 mr-2"
              />
              Contact Now
            </Button>
        </CardContent>
      </Card>
    </motion.div>
            // </Link>
  );
};

export default ProductCard;
