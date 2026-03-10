import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white py-16 px-[105px] font-sans -mt-[110px]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        <div className="flex flex-col">
          <div className="flex items-center mb-4">
            <div className="relative w-[177px] h-[48px] flex items-center justify-center -mt-[10px]">
              <img
                src="/logoo.svg"
                alt="VivaDecor Logo"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
          
          <p className="text-[#D1D1D1] text-sm leading-relaxed mb-6 max-w-[240px]">
            VivaDecor your premier destination for luxury and modern interior design
          </p>
          
          <div className="flex gap-3">
            <a href="#" className="bg-white/5 p-2 rounded hover:bg-white/10 transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="bg-white/5 p-2 rounded hover:bg-white/10 transition-colors">
              <Twitter size={18} />
            </a>
            <a href="#" className="bg-white/5 p-2 rounded hover:bg-white/10 transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="bg-white/5 p-2 rounded hover:bg-white/10 transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-6">Our Services</h3>
          <div className="flex flex-col gap-4 text-sm text-[#D1D1D1]">
            <a href="#" className="hover:text-white transition-colors">Interior design</a>
            <a href="#" className="hover:text-white transition-colors">Outdoor design</a>
            <a href="#" className="hover:text-white transition-colors">Lightning design</a>
            <a href="#" className="hover:text-white transition-colors">Office design</a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-6">Our Services</h3>
          <div className="flex flex-col gap-4 text-sm text-[#D1D1D1]">
            <a href="#" className="hover:text-white transition-colors">Reviews</a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">Press inquires</a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-6">Our Services</h3>
          <div className="flex flex-col gap-4 text-sm text-[#D1D1D1]">
            <p className="hover:text-white cursor-pointer transition-colors">info@vivadecor.com</p>
            <p className="leading-relaxed">
              Design Avenue Cityville,<br />
              CA 90210 United States
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;