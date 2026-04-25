import { motion } from 'motion/react';
import { Phone, Clock, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <img 
              src="/asset_0.png" 
              alt="Rx Smiles Logo" 
              className="h-12 w-auto"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Fallback if asset path is different
                (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=Rx+Smiles';
              }}
            />
            <div className="hidden sm:block">
              <span className="text-clinic-blue font-display font-bold text-xl block leading-tight">Rx Smiles</span>
              <span className="text-clinic-cyan text-xs font-semibold tracking-widest uppercase">Dental Center</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-slate-600 hover:text-clinic-blue font-medium transition-colors">Services</a>
            <a href="#about" className="text-slate-600 hover:text-clinic-blue font-medium transition-colors">About</a>
            <a href="#locations" className="text-slate-600 hover:text-clinic-blue font-medium transition-colors">Locations</a>
            <div className="flex items-center gap-2 text-clinic-blue font-semibold bg-slate-50 px-4 py-2 rounded-full">
              <Phone size={18} />
              <span>+63 956 632 9646</span>
            </div>
            <button className="btn-primary">Book Now</button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-100 px-4 py-6 space-y-4"
        >
          <a href="#services" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-700">Services</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-700">About</a>
          <a href="#locations" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-slate-700">Locations</a>
          <div className="flex items-center gap-2 text-clinic-blue font-semibold pt-2">
            <Phone size={20} />
            <span>+63 956 632 9646</span>
          </div>
          <button className="w-full btn-primary mt-2">Book Now</button>
        </motion.div>
      )}
    </nav>
  );
}
