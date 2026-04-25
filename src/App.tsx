import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Locations from './components/Locations';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <section id="about" className="py-24 bg-clinic-blue text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1588776814546-1ffce47267a5?auto=format&fit=crop&q=80&w=800" 
                    alt="Dental Technology" 
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                   />
                </div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinic-cyan/20 rounded-full blur-3xl" />
              </div>
              <div className="space-y-12">
                <div className="space-y-6">
                  <h2 className="text-clinic-cyan font-bold tracking-widest uppercase text-sm mb-4">Why Choose RX Smiles?</h2>
                  <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight">We Take Your Smile Seriously — 24 Hours a Day.</h3>
                  <p className="text-white/80 text-lg leading-relaxed">
                    Rx Smiles Dental Center is dedicated to providing high-quality dental care with a focus on patient convenience. Our unique overnight service ensures that you never have to wait until morning for urgent dental needs.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6 pb-4">
                  {[
                    "Licensed & Certified Doctors",
                    "Advanced Digital X-Rays",
                    "Overnight Emergency Care",
                    "Comfortable Modern Facility",
                    "Insurance Coordination",
                    "Transparent Pricing"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-clinic-cyan/20 rounded-full flex items-center justify-center text-clinic-cyan font-bold text-xs ring-1 ring-clinic-cyan">✓</div>
                      <span className="font-medium text-white/90">{item}</span>
                    </div>
                  ))}
                </div>
                <button className="bg-clinic-cyan text-clinic-blue hover:text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-clinic-cyan/80 transition-all hover:scale-105 active:scale-95">
                  Meet Our Team
                </button>
              </div>
            </div>
          </div>
        </section>
        <Locations />
        
        {/* Simple CTA Section */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-clinic-blue rounded-[3rem] px-8 py-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
              <div className="relative z-10">
                <h2 className="text-white text-3xl md:text-5xl font-display font-bold mb-8 italic">Ready for a Brighter, Healthier Smile?</h2>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button className="bg-white text-clinic-blue px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all">
                    Book An Appointment
                  </button>
                  <button className="bg-clinic-cyan text-clinic-blue px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-clinic-cyan/80 hover:scale-105 active:scale-95 transition-all">
                    Call +63 956 632 9646
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
