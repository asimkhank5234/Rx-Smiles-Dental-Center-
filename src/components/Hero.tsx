import { motion } from 'motion/react';
import { ShieldCheck, Clock, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-50">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-clinic-blue/5 rounded-l-full -z-10 translate-x-1/2 blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-clinic-cyan/10 rounded-full -z-10 -translate-x-1/2 blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-clinic-cyan/10 text-clinic-blue rounded-full text-sm font-bold uppercase tracking-wider"
            >
              <Clock size={16} />
              <span>We're Open 24/7 — Overnight Care Available</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-[1.1]"
            >
              Expert Dental Care <br />
              <span className="text-clinic-blue italic">Day or Night.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 max-w-xl leading-relaxed"
            >
              Experience world-class dental services around the clock. From emergency extractions to routine checkups, RX Smiles keeps your smile healthy and bright 24/7.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-10"
            >
              <button className="btn-primary flex items-center gap-2">
                Book Consultation
              </button>
              <button className="btn-secondary">
                View Services
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-8 pt-4 border-t border-slate-200"
            >
              <div className="flex items-center gap-2 text-slate-500">
                <ShieldCheck className="text-clinic-cyan" />
                <span className="text-sm font-medium">Licensed Experts</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <MapPin className="text-clinic-cyan" />
                <span className="text-sm font-medium">2 Manila Locations</span>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1629909608135-ca0929944360?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Dental Clinic" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-clinic-blue/40 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-[200px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-clinic-cyan rounded-full flex items-center justify-center text-white">
                  <Clock size={20} />
                </div>
                <span className="font-bold text-clinic-blue">24/7 Service</span>
              </div>
              <p className="text-xs text-slate-500">Open until 6:00 AM daily for your convenience.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
