
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { mockApi } from '../services/mockApi';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const [trending, setTrending] = useState<Product[]>([]);
  const { scrollY } = useScroll();
  
  const textY = useTransform(scrollY, [0, 500], [0, 150]);
  const imgY = useTransform(scrollY, [0, 500], [0, -50]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    mockApi.getProducts().then(prods => {
      setTrending(prods.filter(p => p.isTrending).slice(0, 4));
    });
  }, []);

  return (
    <div className="bg-[#0a0a0c] min-h-screen">
      {/* 3D Parallax Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0c]">
        <motion.div 
          style={{ y: imgY }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1539109132304-399946ad962d?auto=format&fit=crop&w=2070&q=80" 
            alt="Hero Background"
            className="w-full h-full object-cover grayscale opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0c]/50 to-[#0a0a0c]" />
          
          {/* Floating Neon Orbs */}
          <motion.div 
            animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"
          />
          <motion.div 
            animate={{ y: [0, 40, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px]"
          />
        </motion.div>
        
        <div className="relative z-10 text-center px-6">
          <motion.div 
            style={{ y: textY, opacity }}
            className="perspective-1000"
          >
            <motion.p 
              initial={{ opacity: 0, z: -100 }}
              animate={{ opacity: 1, z: 0 }}
              transition={{ duration: 1 }}
              className="text-purple-400 text-xs uppercase tracking-[1em] mb-8 font-bold"
            >
              Beyond the Surface
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, rotateX: -90 }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ delay: 0.3, duration: 1.2 }}
              className="text-white text-6xl md:text-9xl font-serif mb-12 leading-none text-3d-neon"
              style={{ transformStyle: 'preserve-3d' }}
            >
              LUVIA<br/>
              <span className="text-4xl md:text-6xl italic tracking-widest opacity-60 text-blue-300">Architectural Fashion</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Link 
                to="/shop"
                className="group relative inline-flex items-center px-12 py-5 bg-white text-black text-sm uppercase tracking-widest font-bold overflow-hidden rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:shadow-[0_0_40px_rgba(138,43,226,0.6)] transition-shadow duration-500"
              >
                <span className="relative z-10 flex items-center">
                  Shop the Collection <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-2" />
                </span>
                <div className="absolute inset-0 bg-purple-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3D Featured Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          <motion.div 
             whileHover={{ scale: 0.98, rotateY: 10, rotateX: 5 }}
             className="relative h-[700px] glass-panel overflow-hidden shadow-[0_0_30px_rgba(138,43,226,0.2)] transition-all duration-700 rounded-3xl"
             style={{ transformStyle: 'preserve-3d' }}
          >
            <Link to="/shop?cat=Womens" className="block w-full h-full group p-4">
              <div className="w-full h-full relative overflow-hidden rounded-2xl" style={{ transform: 'translateZ(50px)' }}>
                <img 
                  src="https://images.unsplash.com/photo-1494578379344-d6c710382a3d?auto=format&fit=crop&w=1200&q=80" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80"
                  alt="Women"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-12 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/50 to-transparent">
                  <h3 className="text-white text-5xl font-serif mb-6 transform transition-transform group-hover:-translate-y-4 text-3d-neon">Ethereal<br/>Womenswear</h3>
                  <span className="text-purple-300 text-xs tracking-[0.5em] uppercase font-bold border-b border-purple-500/50 pb-2 w-fit">Explore</span>
                </div>
              </div>
            </Link>
          </motion.div>
          
          <motion.div 
             whileHover={{ scale: 0.98, rotateY: -10, rotateX: 5 }}
             className="relative h-[700px] glass-panel overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.2)] transition-all duration-700 mt-24 rounded-3xl"
             style={{ transformStyle: 'preserve-3d' }}
          >
            <Link to="/shop?cat=Mens" className="block w-full h-full group p-4">
              <div className="w-full h-full relative overflow-hidden rounded-2xl" style={{ transform: 'translateZ(50px)' }}>
                <img 
                  src="https://images.unsplash.com/photo-1550991152-123c9a24424b?auto=format&fit=crop&w=1200&q=80" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80"
                  alt="Men"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-12 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/50 to-transparent">
                  <h3 className="text-white text-5xl font-serif mb-6 transform transition-transform group-hover:-translate-y-4" style={{ textShadow: '0 0 20px rgba(59,130,246,0.8)' }}>Structured<br/>Menswear</h3>
                  <span className="text-blue-300 text-xs tracking-[0.5em] uppercase font-bold border-b border-blue-500/50 pb-2 w-fit">Explore</span>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c] via-[#120a1f] to-[#0a0a0c] z-0" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center mb-24 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl font-serif mb-6 text-white text-3d-neon"
            >
              The Sculptural Edit
            </motion.h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_10px_rgba(138,43,226,1)]" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {trending.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Ethos with 3D Float */}
      <section className="py-48 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0c] z-0" />
        <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="space-y-12"
            >
              <h2 className="text-6xl font-serif leading-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Crafting dimensions, not just garments.</h2>
              <p className="text-zinc-400 text-lg leading-loose">
                At LUVIA, we believe fashion is the intersection of architecture and movement. Each piece is engineered with spatial awareness, utilizing premium textiles that interact with light and shadow.
              </p>
              <button className="text-xs uppercase tracking-[0.4em] font-bold border-b-2 border-purple-500 pb-2 hover:text-purple-400 transition-colors shadow-[0_10px_20px_-10px_rgba(138,43,226,1)]">
                Our Philosophy
              </button>
            </motion.div>
             <div className="relative perspective-2000">
               <motion.div 
                 animate={{ 
                   y: [0, -20, 0],
                   rotateX: [2, -2, 2],
                   rotateY: [-2, 2, -2]
                 }}
                 transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                 className="w-full aspect-square glass-panel p-2 shadow-[0_0_50px_rgba(138,43,226,0.3)] overflow-hidden rounded-full"
               >
                 <img 
                    src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1000&q=80" 
                    className="w-full h-full object-cover rounded-full opacity-80"
                    alt="Fabric Detail"
                 />
               </motion.div>
               <motion.div 
                 animate={{ y: [0, 20, 0] }}
                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute -bottom-12 -left-12 w-64 h-64 glass-panel p-4 shadow-[0_0_30px_rgba(59,130,246,0.3)] rounded-2xl"
               >
                 <img 
                    src="https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=600&q=80" 
                    className="w-full h-full object-cover"
                    alt="Detail"
                 />
               </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
