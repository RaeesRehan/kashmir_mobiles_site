"use client"
import Link from "next/link";

 const Footer =() => {
    return (

<footer className="bg-gray-900 text-gray-300 py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-red-600">Kashmir</span>
                <span className="text-white">Mobile</span>
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted destination for premium mobile accessories.
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-red-600 transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-red-600 transition-colors">Products</Link></li>
                <li><Link href="https://wa.me/+923154104696" className="hover:text-red-600 transition-colors">Contact</Link></li>
              </ul>
            </div>
            
            {/* <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-red-600 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Track Order</a></li>
              </ul>
            </div>
             */}
            <div>
              <h3 className="text-white font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2 gap-2">
               <li className="text-red-500 underline"><a href="tel:+92315 4104696" >0315 4104696</a></li>
                <li className="text-red-500 underline">Kashmir Mobile Gujrat</li>
                <li className="text-red-500 underline">Kashmir Plaza Ramtalai</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Kashmir Mobiles. All rights reserved.</p>
          </div>
        </div>
      </footer>
    )

}
export default Footer;