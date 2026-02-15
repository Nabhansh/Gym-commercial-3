import { ShoppingCart, Search, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface NavbarProps {
  onOpenCart: () => void;
  cartCount: number;
}

export function Navbar({ onOpenCart, cartCount }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center font-black text-white text-xl">
                IF
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-2xl font-black text-white tracking-tight">
                IRON<span className="text-red-500">FUEL</span>
              </div>
              <div className="text-xs text-gray-400 font-semibold tracking-wider">SUPPLEMENTS</div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-300 hover:text-white font-semibold transition-colors">
              HOME
            </a>
            <a href="#products" className="text-gray-300 hover:text-white font-semibold transition-colors">
              PRODUCTS
            </a>
            <a href="#about" className="text-gray-300 hover:text-white font-semibold transition-colors">
              ABOUT
            </a>
            <a href="#contact" className="text-gray-300 hover:text-white font-semibold transition-colors">
              CONTACT
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex p-2.5 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <Search className="w-5 h-5 text-gray-300" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex p-2.5 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <User className="w-5 h-5 text-gray-300" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenCart}
              className="relative p-2.5 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-white" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2.5 hover:bg-gray-800 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5 text-gray-300" /> : <Menu className="w-5 h-5 text-gray-300" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-gray-800 py-4 overflow-hidden"
            >
              <div className="flex flex-col gap-4">
                <a href="#home" className="text-gray-300 hover:text-white font-semibold">HOME</a>
                <a href="#products" className="text-gray-300 hover:text-white font-semibold">PRODUCTS</a>
                <a href="#about" className="text-gray-300 hover:text-white font-semibold">ABOUT</a>
                <a href="#contact" className="text-gray-300 hover:text-white font-semibold">CONTACT</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
