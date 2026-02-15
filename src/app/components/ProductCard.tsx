import { motion } from 'motion/react';
import { ShoppingCart, Star } from 'lucide-react';

interface ProductCardProps {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
  weight?: string;
  onAddToCart: (product: any) => void;
}

export function ProductCard({ 
  id,
  name, 
  category, 
  price, 
  originalPrice, 
  image, 
  rating, 
  reviews,
  inStock,
  badge,
  weight = '1 kg',
  onAddToCart
}: ProductCardProps) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="group relative bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-red-600 transition-all duration-300"
    >
      {/* Badge */}
      {badge && (
        <div className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">
          {badge}
        </div>
      )}

      {/* Discount Badge */}
      {originalPrice && (
        <div className="absolute top-3 right-3 z-10 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded">
          {discount}% OFF
        </div>
      )}

      {/* Out of Stock Overlay */}
      {!inStock && (
        <div className="absolute inset-0 bg-black/80 z-10 flex items-center justify-center">
          <span className="text-white font-bold text-lg">OUT OF STOCK</span>
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-800">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="text-xs text-red-500 font-bold mb-1 uppercase tracking-wide">
          {category}
        </div>
        
        <h3 className="text-white font-bold text-base mb-2 line-clamp-2">
          {name}
        </h3>

        <div className="text-xs text-gray-400 mb-3">{weight}</div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-gray-400 text-xs">({reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl font-black text-white">${price}</span>
          {originalPrice && (
            <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
          )}
        </div>

        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAddToCart({ id, name, price, image, weight })}
          disabled={!inStock}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ShoppingCart className="w-4 h-4" />
          ADD TO CART
        </motion.button>
      </div>
    </motion.div>
  );
}
