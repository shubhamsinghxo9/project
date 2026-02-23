import React, { useState } from 'react';
import { ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { id: 1, name: "Series 01 Chair", price: "240", category: "Furniture" },
    { id: 2, name: "Minimalist Lamp", price: "85", category: "Lighting" },
    { id: 3, name: "Ceramic Vase", price: "45", category: "Decor" },
    { id: 4, name: "Canvas Tote", price: "32", category: "Accessories" },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1a1a1a] selection:bg-black selection:text-white">
      
      {/* --- Minimal Navigation --- */}
      <nav className="flex justify-between items-center px-6 py-8 md:px-12 sticky top-0 bg-[#fafafa]/80 backdrop-blur-md z-50">
        <div className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </div>
        
        <h1 className="text-xl font-bold tracking-tighter uppercase">Studio.</h1>
        
        <ul className="hidden md:flex gap-10 text-xs font-medium uppercase tracking-widest">
          <li className="cursor-pointer hover:opacity-50 transition">Shop</li>
          <li className="cursor-pointer hover:opacity-50 transition">Archive</li>
          <li className="cursor-pointer hover:opacity-50 transition">About</li>
        </ul>

        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setCartCount(cartCount + 1)}>
          <span className="text-[10px] font-bold underline underline-offset-4">CART ({cartCount})</span>
          <ShoppingBag size={18} className="group-hover:scale-110 transition" />
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <header className="px-6 md:px-12 py-12 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-5xl md:text-7xl font-light leading-tight tracking-tight">
            Objects for the <span className="italic font-serif">modern</span> home.
          </h2>
          <button className="mt-10 flex items-center gap-3 text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:gap-5 transition-all">
            Explore Collection <ArrowRight size={16} />
          </button>
        </div>
      </header>

      {/* --- Product Grid --- */}
      <main className="px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Image Placeholder */}
              <div className="aspect-[3/4] bg-[#ececec] mb-4 flex items-center justify-center overflow-hidden relative">
                 <div className="w-full h-full bg-neutral-200 group-hover:scale-105 transition-transform duration-700" />
                 <button 
                  onClick={(e) => {e.stopPropagation(); setCartCount(cartCount + 1)}}
                  className="absolute bottom-4 bg-white text-black px-6 py-2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-tighter shadow-sm"
                 >
                   Add to Bag
                 </button>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">{product.category}</p>
                  <h3 className="text-sm font-medium">{product.name}</h3>
                </div>
                <p className="text-sm font-light">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- Simple Footer --- */}
      <footer className="px-6 md:px-12 py-12 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] text-gray-400 uppercase tracking-widest">© 2026 Studio Minimal</p>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold">
          <a href="#" className="hover:opacity-50">Instagram</a>
          <a href="#" className="hover:opacity-50">Privacy</a>
          <a href="#" className="hover:opacity-50">Terms</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
