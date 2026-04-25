import { motion } from 'motion/react';
import { Sparkles, Activity, ShieldPlus, HeartPulse, UserRound, Zap } from 'lucide-react';

const services = [
  {
    title: "General Dentistry",
    desc: "Routine checkups, cleanings, and preventative care to keep your smile healthy.",
    icon: ShieldPlus,
    color: "bg-clinic-blue text-white"
  },
  {
    title: "Emergency Care",
    desc: "Available 24/7. We handle sudden pain, broken teeth, and urgent extractions.",
    icon: Zap,
    color: "bg-clinic-red text-white"
  },
  {
    title: "Cosmetic Dentistry",
    desc: "Teeth whitening, veneers, and smile makeovers tailored to your facial features.",
    icon: Sparkles,
    color: "bg-clinic-cyan text-clinic-blue"
  },
  {
    title: "Orthodontics",
    desc: "Braces and aligners for all ages. Perfect your bite and straighten your smile.",
    icon: Activity,
    color: "bg-clinic-blue text-white"
  },
  {
    title: "Oral Surgery",
    desc: "Expert surgical procedures including wisdom tooth removal and implants.",
    icon: HeartPulse,
    color: "bg-slate-800 text-white"
  },
  {
    title: "Pediatric Care",
    desc: "Gentle and fun dental care specifically designed for our youngest patients.",
    icon: UserRound,
    color: "bg-clinic-cyan text-clinic-blue"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-clinic-cyan font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 italic">Comprehensive Care for Every Smile</h3>
          <p className="text-slate-600 text-lg leading-relaxed">From preventative care to complex restorative procedures, our team of licensed experts is here to provide high-quality treatment in a comfortable environment.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 transition-all hover:shadow-2xl hover:shadow-clinic-blue/5 hover:bg-white"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-current/10`}>
                <service.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
              <p className="text-slate-500 leading-relaxed text-sm">{service.desc}</p>
              <button className="mt-6 text-clinic-blue font-bold flex items-center gap-1 hover:gap-3 transition-all">
                Learn More <span className="text-lg">→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
