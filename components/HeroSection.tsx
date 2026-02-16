'use client';
import React from 'react';
import SmoothMotionDiv from './SmoothMotionDiv';
import { motion } from 'motion/react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen w-full flex justify-center items-center bg-linear-to-br from-white via-red-50/30 to-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden ">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-red-600/10 rounded-full blur-xl"
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-40 right-20 w-32 h-32 bg-red-500/10 rounded-full blur-xl"
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        
        <motion.div
          className="absolute bottom-32 left-1/4 w-24 h-24 bg-red-400/10 rounded-full blur-xl"
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.45, 0.25]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Decorative circles */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-16 h-16 border-2 border-red-200 rounded-full"
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        <motion.div
          className="absolute bottom-1/3 left-1/3 w-12 h-12 border-2 border-red-300 rounded-full"
          animate={{
            rotate: -360,
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="container mx-auto px-6 min-h-screen flex items-center justify-center relative z-10">
        <div className="text-center max-w-5xl">
          <SmoothMotionDiv delay={0.1}>
            <Badge className="mb-6 bg-red-100 text-red-700 hover:bg-red-200 border-0 px-4 py-2 text-sm">
              <Sparkles className="w-3 h-3 mr-2" />
              New Collection Available
            </Badge>
          </SmoothMotionDiv>
          
          <SmoothMotionDiv delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight">
              Premium <span className="text-red-600 relative">
                Mobile
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-red-600/30 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </span>
              <br />
              Accessories
            </h1>
          </SmoothMotionDiv>
          
          <SmoothMotionDiv delay={0.4}>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Elevate your mobile experience with our curated collection of premium accessories designed for style and functionality.
            </p>
          </SmoothMotionDiv>
          
          <SmoothMotionDiv delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/products">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                Explore Collection
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
                </Link>
                            
              <Link href="/products?category=Deals">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-gray-300 hover:border-red-600 hover:text-red-600 px-8 py-6 rounded-full text-lg font-semibold transition-all duration-300"
                >
                  View Deals
                </Button>
              </Link>

            </div>
          </SmoothMotionDiv>

          {/* Stats */}
          <SmoothMotionDiv delay={0.8}>
            <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { label: "Products", value: "500+" },
                { label: "Happy Customers", value: "10K+" },
                { label: "5-Star Reviews", value: "2K+" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-red-600 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-gray-600">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </SmoothMotionDiv>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 10, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <motion.div
            className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2"
            animate={{
              y: [0, 16, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;