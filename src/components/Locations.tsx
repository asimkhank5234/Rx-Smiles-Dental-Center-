import { motion } from 'motion/react';
import { MapPin, Phone, Calendar, Clock } from 'lucide-react';

const locations = [
  {
    name: "Manila Branch",
    address: "1400 Maceda St., Sampaloc Manila",
    phone: "+63 956 632 9646",
    hours: "9:00 AM - 6:00 AM (Overnight)",
    days: "Monday to Saturday",
    special: "Overnight service available for your convenience!"
  },
  {
    name: "Tarlac Branch",
    address: "Open Monday to Sunday",
    phone: "+63 956 632 9646",
    hours: "9:00 AM - 6:00 AM (Overnight)",
    days: "Monday to Sunday",
    special: "Full week coverage for all your dental needs."
  }
];

export default function Locations() {
  return (
    <section id="locations" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-clinic-cyan font-bold tracking-widest uppercase text-sm mb-4">Visit Us</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-16">Two Locations, <br />One High Standard.</h3>
            
            <div className="space-y-6">
              {locations.map((loc, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="text-clinic-blue" />
                    <h4 className="text-xl font-bold text-clinic-blue">{loc.name}</h4>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-slate-600">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="mt-1 flex-shrink-0 text-slate-400" />
                      <span>{loc.address}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone size={18} className="mt-1 flex-shrink-0 text-slate-400" />
                      <span>{loc.phone}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock size={18} className="mt-1 flex-shrink-0 text-slate-400" />
                      <span className="font-semibold text-clinic-red">{loc.hours}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar size={18} className="mt-1 flex-shrink-0 text-slate-400" />
                      <span>{loc.days}</span>
                    </div>
                  </div>
                  
                  <p className="mt-6 text-sm bg-clinic-blue/5 text-clinic-blue px-4 py-2 rounded-lg font-medium inline-block">
                    {loc.special}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[400px] lg:h-[600px] border-8 border-white">
            {/* Using a placeholder for map feeling */}
            <img 
              src="https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800" 
              alt="Medical Center Location" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-clinic-blue/20 flex items-center justify-center">
              <button className="bg-white text-clinic-blue font-bold px-8 py-4 rounded-full shadow-2xl flex items-center gap-2 hover:bg-clinic-blue hover:text-white hover:scale-105 active:scale-95 transition-all">
                <MapPin /> Get Directions
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
