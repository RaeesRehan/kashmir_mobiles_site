'use client';
import SmoothMotionDiv from '@/components/SmoothMotionDiv';
import { motion } from 'motion/react';
import { Button } from "@/components/ui/button";
import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  ShoppingBag, 
  Star,
  TrendingUp,
  Shield,
  Truck,
  Headphones,
  Battery,
  Smartphone,
  Watch,
  Cable,
  ArrowRight
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import {Product} from "@/types/types"
import Link from "next/link";
import Image from 'next/image';
import { products } from '@/data/products';
import { FaWhatsapp, FaTiktok, FaInstagram, FaFacebook } from 'react-icons/fa';
interface ProductCard {
  product:Product;
}

export default function Home() {

  // const products = [
  //   { 
  //     id: 1, 
  //     title: "Wireless Fast Charger", 
  //     price: "$49.99", 
  //     image: "https://images.unsplash.com/photo-1591290619762-c588dc43f1f2?w=500&h=500&fit=crop", 
  //     badge: "Best Seller" 
  //   },
  //   { 
  //     id: 2, 
  //     title: "Premium Leather Case", 
  //     price: "$39.99", 
  //     image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop", 
  //   },
  //   { 
  //     id: 3, 
  //     title: "Bluetooth Headphones", 
  //     price: "$89.99", 
  //     image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop", 
  //     badge: "New" 
  //   },
  //   { 
  //     id: 4, 
  //     title: "Tempered Glass Protector", 
  //     price: "$24.99", 
  //     image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&h=500&fit=crop", 
  //   },
  //   { 
  //     id: 5, 
  //     title: "20000mAh Power Bank", 
  //     price: "$59.99", 
  //     image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop", 
  //   },
  //   { 
  //     id: 6, 
  //     title: "Magnetic Car Mount", 
  //     price: "$29.99", 
  //     image: "https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=500&h=500&fit=crop", 
  //     badge: "Sale" 
  //   },
  //   { 
  //     id: 7, 
  //     title: "USB-C Braided Cable", 
  //     price: "$19.99", 
  //     image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&h=500&fit=crop", 
  //   },
  //   { 
  //     id: 8, 
  //     title: "Adjustable Phone Stand", 
  //     price: "$34.99", 
  //     image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop", 
  //   },
  // ];

  const categories = [
    { name: "Phone Cases", icon: Smartphone, color: "bg-red-50", iconColor: "text-red-600" },
    { name: "Chargers", icon: Battery, color: "bg-red-50", iconColor: "text-red-600" },
    { name: "Audio", icon: Headphones, color: "bg-red-50", iconColor: "text-red-600" },
    { name: "Cables", icon: Cable, color: "bg-red-50", iconColor: "text-red-600" },
    { name: "Smartwatches", icon: Watch, color: "bg-red-50", iconColor: "text-red-600" },
    { name: "Accessories", icon: ShoppingBag, color: "bg-red-50", iconColor: "text-red-600" },
  ];

  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "On orders over $50"
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "100% secure transactions"
    },
    {
      icon: TrendingUp,
      title: "Best Prices",
      description: "Competitive pricing guaranteed"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Dedicated customer service"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Verified Buyer",
      comment: "Exceptional quality and design! The accessories completely transformed my mobile experience. Fast shipping too!",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
      name: "Michael Chen",
      role: "Tech Enthusiast",
      comment: "Best mobile accessory store I've found. The products are premium quality and the customer service is outstanding.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
    },
    {
      name: "Emma Williams",
      role: "Happy Customer",
      comment: "Love everything I've ordered! Great prices, excellent quality, and beautiful packaging. Highly recommended!",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma"
    }
  ];

  return (
    <>
    <PageTransition>
    <main className="min-h-screen bg-white">


      <div className="pt-20">
        <HeroSection />
      </div>

      {/* Featured Products Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="container mx-auto">
          <SmoothMotionDiv delay={0.1}>
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-red-100 text-red-700 hover:bg-red-200 border-0">
                Featured Products
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Trending <span className="text-red-600">Accessories</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Handpicked selection of our most popular items
              </p>
            </div>
          </SmoothMotionDiv>

          <SmoothMotionDiv>
          <div className="flex justify-evenly flex-wrap gap-8">
            {products.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`} // pass only ID
                  className="block"
                >
              <ProductCard
              product={product}
              />
              </Link>
            ))}
          </div>
            </SmoothMotionDiv>

          <SmoothMotionDiv delay={0.2}>
            <div className="text-center">
              <Link href="/products" className="text-red-600 hover:underline">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-full px-8 mt-12"
              >
                View All Products
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              </Link>
            </div>
          </SmoothMotionDiv>
        </div>
      </section>
          <SmoothMotionDiv delay={0.1}>
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-red-100 text-red-700 hover:bg-red-200 border-0">
                Shop by Category
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Find Your Perfect <span className="text-red-600">Accessory</span>
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Discover our wide range of mobile accessories tailored to your needs
              </p>
            </div>
          </SmoothMotionDiv>
      
      {/* Categories Section */}
      <section className="py-20  from-white to-gray-50 bg-linear-to-b ">
        <div className="container mx-auto px-6">
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <SmoothMotionDiv key={index} delay={0.1 * index}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="cursor-pointer border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-white">
                    <CardContent className="p-6 text-center">
                      <div className={`${category.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                        <category.icon className={`w-8 h-8 ${category.iconColor}`} />
                      </div>
                      <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    </CardContent>
                  </Card>
                </motion.div>
              </SmoothMotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <SmoothMotionDiv key={index} delay={0.1 * index}>
                <motion.div
                  className="flex items-center gap-4"
                  whileHover={{ x: 5 }}
                >
                  <div className="bg-red-50 w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              </SmoothMotionDiv>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <SmoothMotionDiv delay={0.1}>
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-red-100 text-red-700 hover:bg-red-200 border-0">
                Testimonials
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                What Our <span className="text-red-600">Customers</span> Say
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Don't just take our word for it - hear from our satisfied customers
              </p>
            </div>
          </SmoothMotionDiv>
          
          <div className="flex flex-row w-full gap-8">
            {testimonials.map((testimonial, index) => (
              <SmoothMotionDiv key={index} delay={0.1 * index}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-white shadow-md hover:shadow-xl transition-all duration-300 border-0 h-full">
                    <CardContent className="p-8">
                      <div className="flex items-center gap-4 mb-4">
                        <Image 
                          width={56}
                          height={56}
                          src={testimonial.avatar} 
                          alt={testimonial.name}
                          className="w-14 h-14 rounded-full bg-gray-100"
                        />
                        <div>
                          <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                          <p className="text-sm text-gray-500">{testimonial.role}</p>
                        </div>
                      </div>
                      {/* <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div> */}
                      <p className="text-gray-600 leading-relaxed">
                        "{testimonial.comment}"
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </SmoothMotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-linear-to-br from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-6">
          <SmoothMotionDiv delay={0.1}>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Feel free to contact for latest offers and accessories
              </h2>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <a href="https://wa.me/+923154104696" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-green-500 hover:bg-green-700 text-white rounded-full px-8 whitespace-nowrap">
                    <FaWhatsapp className="w-6 h-6 mr-2" />
                    Whatsapp
                  </Button>
                </a>
                <a href="https://www.instagram.com/yourhandle/" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-pink-500 hover:bg-pink-700 text-white rounded-full px-8 whitespace-nowrap">
                    <FaInstagram className="w-6 h-6 mr-2" />
                    Instagram
                  </Button>
                </a>
                <a href="https://www.tiktok.com/@yourhandle" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-black hover:bg-gray-700 text-white rounded-full px-8 whitespace-nowrap">
                    <FaTiktok className="w-6 h-6 mr-2" />
                    Tiktok
                  </Button>
                </a>
                <a href="https://www.facebook.com/yourhandle/" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-blue-500 hover:bg-blue-700 text-white rounded-full px-8 whitespace-nowrap">
                    <FaFacebook className="w-6 h-6 mr-2" />
                    Facebook
                  </Button>
                </a>
              </div>
              {/* <p className="text-red-100 text-lg mb-8">
                Subscribe to our newsletter and get exclusive deals delivered to your inbox
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white text-gray-900 border-0 h-12 rounded-full px-6"
                />
                <Button 
                  size="lg"
                  className="bg-white text-red-600 hover:bg-gray-100 rounded-full px-8 whitespace-nowrap"
                >
                  Subscribe
                </Button>
              </div> */}
            </div>
          </SmoothMotionDiv>
        </div>
      </section>

    </main>
    </PageTransition>
    </>
  );
}