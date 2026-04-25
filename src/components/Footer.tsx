import { Facebook, Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-clinic-blue text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg">
                <img 
                  src="/asset_0.png" 
                  alt="Rx Smiles" 
                  className="h-8 w-auto"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=RX';
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-2xl font-display font-bold">Rx Smiles</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Leading the way in 24/7 dental care. Keeping the smiles of Manila and Tarlac healthy and bright, day and night.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-clinic-blue transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-clinic-blue transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-clinic-blue transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#locations" className="hover:text-white transition-colors">Locations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Patient Forum</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1" />
                <span>info@rxsmilesdental.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Facebook size={18} className="mt-1" />
                <span>@RxSmilesDentalCenter</span>
              </li>
              <li className="bg-white/10 p-4 rounded-xl text-white">
                <p className="text-xs uppercase tracking-widest font-bold mb-1 opacity-70">Hotline</p>
                <p className="text-xl font-bold">+63 956 632 9646</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-white/70 mb-4 text-sm">Join 200+ patients in our community for oral health tips.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 flex-grow focus:outline-none focus:border-white transition-colors"
              />
              <button className="bg-white text-clinic-blue px-4 py-2 rounded-lg font-bold">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Rx Smiles Dental Center. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <span>Website designed by</span>
            <span className="font-bold text-white/80">WebmatrixSolution</span>
          </div>
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
