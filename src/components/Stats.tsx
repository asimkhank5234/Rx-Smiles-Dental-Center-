import { motion } from 'motion/react';
import { Users, Award, Heart, ThumbsUp } from 'lucide-react';

const stats = [
  {
    label: "Satisfied Patients",
    value: "15k+",
    icon: Users,
    color: "text-clinic-blue",
    bg: "bg-clinic-blue/5"
  },
  {
    label: "Years Excellence",
    value: "10+",
    icon: Award,
    color: "text-clinic-cyan",
    bg: "bg-clinic-cyan/10"
  },
  {
    label: "Successful Procedures",
    value: "25k+",
    icon: Heart,
    color: "text-clinic-blue",
    bg: "bg-clinic-blue/5"
  },
  {
    label: "Positive Reviews",
    value: "99%",
    icon: ThumbsUp,
    color: "text-clinic-cyan",
    bg: "bg-clinic-cyan/10"
  }
];

export default function Stats() {
  return (
    <section className="relative -mt-16 z-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 md:p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center group hover:scale-105 transition-transform"
            >
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <span className={`text-3xl md:text-4xl font-display font-bold mb-1 ${stat.color}`}>
                {stat.value}
              </span>
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
