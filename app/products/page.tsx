// "use client";

// import { useState, useMemo } from "react";
// import { motion } from "motion/react";

// const productsData = [
//   {
//     id: 1,
//     title: "Ceiling Fan Classic",
//     price: 8500,
//     category: "Ceiling",
//     image: "/fans/fan1.jpg",
//   },
//   {
//     id: 2,
//     title: "Premium Energy Saver",
//     price: 12500,
//     category: "Premium",
//     image: "/fans/fan2.jpg",
//   },
//   {
//     id: 3,
//     title: "Wall Fan Pro",
//     price: 6200,
//     category: "Wall",
//     image: "/fans/fan3.jpg",
//   },
//   {
//     id: 4,
//     title: "Luxury Gold Edition",
//     price: 18500,
//     category: "Premium",
//     image: "/fans/fan4.jpg",
//   },
// ];

// const categories = ["All", "Ceiling", "Wall", "Premium"];

// export default function ProductsPage() {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [maxPrice, setMaxPrice] = useState(20000);

//   const filteredProducts = useMemo(() => {
//     return productsData.filter((product) => {
//       const matchesSearch = product.title
//         .toLowerCase()
//         .includes(search.toLowerCase());

//       const matchesCategory =
//         category === "All" || product.category === category;

//       const matchesPrice = product.price <= maxPrice;

//       return matchesSearch && matchesCategory && matchesPrice;
//     });
//   }, [search, category, maxPrice]);

//   return (
//     <div className="min-h-screen bg-gray-50 pt-28 px-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-4xl font-semibold mb-10"
//         >
//           Our Products
//         </motion.h1>

//         {/* Filters */}
//         <div className="bg-white rounded-2xl shadow-sm p-6 mb-10 grid md:grid-cols-3 gap-6">
//           {/* Search */}
//           <div>
//             <label className="text-sm text-gray-500">Search</label>
//             <input
//               type="text"
//               placeholder="Search fans..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full mt-2 px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-black"
//             />
//           </div>

//           {/* Category */}
//           <div>
//             <label className="text-sm text-gray-500">Category</label>
//             <select
//               value={category}
//               onChange={(e) => setCategory(e.target.value)}
//               className="w-full mt-2 px-4 py-2 rounded-lg border"
//             >
//               {categories.map((cat) => (
//                 <option key={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>

//           {/* Price */}
//           <div>
//             <label className="text-sm text-gray-500">
//               Max Price: Rs {maxPrice}
//             </label>
//             <input
//               type="range"
//               min="3000"
//               max="20000"
//               step="500"
//               value={maxPrice}
//               onChange={(e) => setMaxPrice(Number(e.target.value))}
//               className="w-full mt-2"
//             />
//           </div>
//         </div>

//         {/* Products Grid */}
//         <motion.div
//           layout
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
//         >
//           {filteredProducts.map((product) => (
//             <motion.div
//               key={product.id}
//               layout
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               whileHover={{ y: -8 }}
//               className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer"
//             >
//               <div className="h-56 bg-gray-100 flex items-center justify-center">
//                 <img
//                   src={product.image}
//                   alt={product.title}
//                   className="h-48 object-contain"
//                 />
//               </div>

//               <div className="p-5">
//                 <h3 className="font-medium text-lg">{product.title}</h3>
//                 <p className="text-gray-500 mt-1">
//                   Rs {product.price.toLocaleString()}
//                 </p>

//                 <button className="mt-4 w-full py-2 rounded-lg bg-black text-white hover:opacity-90 transition">
//                   View Product
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Empty state */}
//         {filteredProducts.length === 0 && (
//           <p className="text-center text-gray-500 mt-16">
//             No products found.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }


"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ParallaxHero from "@/components/ParallaxHero";
import PageTransition from "@/components/PageTransition";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import Image from 'next/image';

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [visible, setVisible] = useState(9);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  
  
  useEffect(() => {
    if (categoryParam) {
      setCategory(categoryParam);
    }
  }, [categoryParam]);
  
  const filteredProducts = useMemo(() => {
    let list = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    // list.sort((a, b) => (sort === "price-low" ? a.price - b.price : b.price - a.price));

    if (sort === "name") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [search, category, sort]);

  const visibleProducts = filteredProducts.slice(0, visible);

  return (
    <>
    <PageTransition>
    <ParallaxHero />

    <div className="min-h-screen bg-gray-50 pt-28 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10">

        {/* Sticky Sidebar */}
        <aside className="lg:sticky lg:top-28 h-fit bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-semibold text-lg mb-6">Filters</h2>

          {/* Search */}
          <div className="mb-6">
            <label className="text-sm text-gray-500">Search</label>
            <input
              type="text"
              placeholder="Search fans..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full mt-2 px-4 py-2 rounded-lg border"
            />
          </div>

          {/* Category */}
          <div className="mb-6">
            <label className="text-sm text-gray-500">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full mt-2 px-4 py-2 rounded-lg border"
            >
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="text-sm text-gray-500">Sort</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full mt-2 px-4 py-2 rounded-lg border"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </aside>

        {/* Products Section */}
        <section className="lg:col-span-3 mb-10">

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {visibleProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-sm shadow-lg border "
              >
                <ProductCard key={product.id} product={product} />
              </motion.div>
            ))}
          </motion.div>


          {/* Load More */}
          {visible < filteredProducts.length && (
            <div className="flex justify-center mt-12">
              <Button
                variant="outline"
                className="bg-accent hover:bg-accent-hover text-accent-foreground hover:text-accent-foreground-hover shadow-sm rounded-lg px-4 py-2 transition-all"
                onClick={() => setVisible((v) => v + 9)}
              >
                Load More
              </Button>
            </div>
          )}
        </section>
      </div>

      {/* Quick View Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-3xl">
          {selectedProduct && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-100 rounded-xl p-6 flex items-center justify-center">
                <Image
                  alt={selectedProduct.title}
                  src={selectedProduct.image}
                  className="h-56 object-contain"
                />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">
                  {selectedProduct.title}
                </h2>
                <p className="text-xl mt-3 text-gray-600">
                  Rs {selectedProduct.price.toLocaleString()}
                </p>

                <Button className="mt-6 w-full">
                  Add to Cart
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
    </PageTransition>
    </>
  );
}
