import { useState } from 'react';
import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CartSidebar } from './components/CartSidebar';
import { CheckoutModal } from './components/CheckoutModal';
import { Dumbbell, Trophy, Users, Shield } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  weight: string;
  quantity: number;
}

const categories = ['All Products', 'Protein', 'Creatine', 'Pre-Workout', 'BCAAs', 'Mass Gainer', 'Protein Bars'];

const products = [
  {
    id: 1,
    name: 'Whey Protein Isolate Premium Blend',
    category: 'Protein',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1704650311140-aba27da8623d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwcG93ZGVyJTIwc3VwcGxlbWVudCUyMG51dHJpdGlvbnxlbnwxfHx8fDE3NzA5Mjk4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 1247,
    inStock: true,
    badge: 'BESTSELLER',
    weight: '1 kg'
  },
  {
    id: 2,
    name: 'Creatine Monohydrate Pure Micronized',
    category: 'Creatine',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1768161680813-615df885ff82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGluZSUyMHN1cHBsZW1lbnQlMjBib3R0bGUlMjBneW18ZW58MXx8fHwxNzcwOTk4NzU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 892,
    inStock: true,
    weight: '300 g'
  },
  {
    id: 3,
    name: 'Pre-Workout Energy Boost Explosive Formula',
    category: 'Pre-Workout',
    price: 39.99,
    originalPrice: 49.99,
    image: 'https://images.unsplash.com/photo-1704650311140-aba27da8623d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmUlMjB3b3Jrb3V0JTIwc3VwcGxlbWVudCUyMHBvd2RlcnxlbnwxfHx8fDE3NzA5OTg3NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4,
    reviews: 634,
    inStock: true,
    badge: 'TOP RATED',
    weight: '500 g'
  },
  {
    id: 4,
    name: 'BCAA Amino Acids Recovery Complex',
    category: 'BCAAs',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1740592754365-2117f5977528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiY2FhJTIwYW1pbm8lMjBhY2lkcyUyMHN1cHBsZW1lbnR8ZW58MXx8fHwxNzcwOTg3NjU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 456,
    inStock: true,
    weight: '400 g'
  },
  {
    id: 5,
    name: 'Protein Bars High Protein Snack Pack',
    category: 'Protein Bars',
    price: 24.99,
    originalPrice: 32.99,
    image: 'https://images.unsplash.com/photo-1638536534782-6c7cf0802d1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBmaXRuZXNzJTIwcHJvdGVpbiUyMGJhcnxlbnwxfHx8fDE3NzA5OTg3NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4,
    reviews: 789,
    inStock: true,
    weight: '12 bars'
  },
  {
    id: 6,
    name: 'Mass Gainer Extreme Muscle Builder',
    category: 'Mass Gainer',
    price: 59.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1704694671866-f83e0b91df09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNzJTIwZ2FpbmVyJTIwc3VwcGxlbWVudHxlbnwxfHx8fDE3NzA5OTg3NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 523,
    inStock: true,
    badge: 'HOT DEAL',
    weight: '3 kg'
  },
  {
    id: 7,
    name: 'Whey Protein Concentrate Chocolate Flavor',
    category: 'Protein',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1704650311140-aba27da8623d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwcG93ZGVyJTIwc3VwcGxlbWVudCUyMG51dHJpdGlvbnxlbnwxfHx8fDE3NzA5Mjk4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4,
    reviews: 912,
    inStock: true,
    weight: '1 kg'
  },
  {
    id: 8,
    name: 'Creatine HCL Advanced Formula',
    category: 'Creatine',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1768161680813-615df885ff82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGluZSUyMHN1cHBsZW1lbnQlMjBib3R0bGUlMjBneW18ZW58MXx8fHwxNzcwOTk4NzU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 367,
    inStock: false,
    weight: '250 g'
  },
  {
    id: 9,
    name: 'Plant Based Protein Vegan Formula',
    category: 'Protein',
    price: 54.99,
    originalPrice: 64.99,
    image: 'https://images.unsplash.com/photo-1704650311140-aba27da8623d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwcG93ZGVyJTIwc3VwcGxlbWVudCUyMG51dHJpdGlvbnxlbnwxfHx8fDE3NzA5Mjk4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4,
    reviews: 445,
    inStock: true,
    weight: '1 kg'
  },
  {
    id: 10,
    name: 'Pre-Workout Pump Formula Zero Sugar',
    category: 'Pre-Workout',
    price: 42.99,
    image: 'https://images.unsplash.com/photo-1704650311140-aba27da8623d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmUlMjB3b3Jrb3V0JTIwc3VwcGxlbWVudCUyMHBvd2RlcnxlbnwxfHx8fDE3NzA5OTg3NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 5,
    reviews: 678,
    inStock: true,
    weight: '600 g'
  }
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const filteredProducts = selectedCategory === 'All Products' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleAddToCart = (product: any) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev =>
        prev.map(item => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-black">
      <Navbar onOpenCart={() => setIsCartOpen(true)} cartCount={cartItems.length} />
      <Hero />
      
      {/* Categories Section */}
      <section className="bg-gray-900 border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 px-6 py-3 rounded-lg font-bold transition-all whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              PREMIUM <span className="text-red-600">SUPPLEMENTS</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Science-backed supplements to help you reach your fitness goals
            </p>
          </motion.div>

          {/* Products Grid - Minimum 2 columns on mobile */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} {...product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              WHY CHOOSE <span className="text-red-600">IRONFUEL</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We're committed to providing the highest quality supplements for serious athletes
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Dumbbell className="w-12 h-12" />,
                title: 'Premium Quality',
                description: 'Only the finest ingredients in every product'
              },
              {
                icon: <Trophy className="w-12 h-12" />,
                title: 'Proven Results',
                description: 'Backed by science and trusted by athletes'
              },
              {
                icon: <Users className="w-12 h-12" />,
                title: '50K+ Athletes',
                description: 'Join thousands of satisfied customers'
              },
              {
                icon: <Shield className="w-12 h-12" />,
                title: '100% Guarantee',
                description: 'Money back if you\'re not satisfied'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gray-800 border border-gray-700 rounded-xl p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600/20 rounded-full mb-6 text-red-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-black text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
              READY TO START YOUR <span className="text-red-600">JOURNEY?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              Get exclusive deals and nutrition tips straight to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-gray-900 border border-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors"
              >
                SUBSCRIBE
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center font-black text-white">
                  IF
                </div>
                <span className="text-xl font-black text-white">IRONFUEL</span>
              </div>
              <p className="text-gray-400 text-sm">
                Premium supplements for serious athletes
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#home" className="hover:text-white">Home</a></li>
                <li><a href="#products" className="hover:text-white">Products</a></li>
                <li><a href="#about" className="hover:text-white">About</a></li>
                <li><a href="#contact" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Protein</a></li>
                <li><a href="#" className="hover:text-white">Creatine</a></li>
                <li><a href="#" className="hover:text-white">Pre-Workout</a></li>
                <li><a href="#" className="hover:text-white">BCAAs</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Refund Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 IronFuel. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        total={total}
      />
    </div>
  );
}
