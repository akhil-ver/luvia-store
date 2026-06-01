
import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative cursor-pointer"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div 
          style={{ transform: "translateZ(50px)" }}
          className="relative aspect-[3/4] overflow-hidden glass-panel shadow-[0_10px_30px_rgba(138,43,226,0.15)] transition-all duration-500 group-hover:shadow-[0_15px_40px_rgba(138,43,226,0.4)] rounded-2xl"
        >
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          {product.isTrending && (
            <span 
              style={{ transform: "translateZ(30px)" }}
              className="absolute top-4 left-4 glass-panel text-white px-3 py-1.5 text-[10px] uppercase tracking-widest font-bold shadow-[0_0_15px_rgba(138,43,226,0.5)] rounded-full border border-purple-500/30"
            >
              Trending
            </span>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        </div>
        
        <div 
          style={{ transform: "translateZ(20px)" }}
          className="mt-6 flex flex-col items-center glass-panel mx-4 p-4 rounded-xl -mt-8 relative z-10 border border-white/5"
        >
          <p className="text-[10px] uppercase tracking-widest text-purple-400 mb-1 font-bold">{product.category}</p>
          <h3 className="text-sm font-medium text-center text-white group-hover:text-purple-300 transition-colors drop-shadow-md">{product.name}</h3>
          <p className="mt-2 text-sm text-blue-300 font-light tracking-wide">${product.price}</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
