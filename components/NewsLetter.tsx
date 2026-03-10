import { Mail } from 'lucide-react';

const NewsletterSubscription = () => {
  return (

    <section className="w-full bg-white py-20 mt-24 lg:mt-[206px] max-w-[1729px] mx-auto">
      
      <div className="mx-auto px-6 lg:px-[375px] flex flex-col items-center">
        
        
        <div className="w-full max-w-[849px] text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] font-semibold text-[#1a1a1a] leading-tight tracking-tight">
            Subscribe to Our Newsletter <br className="hidden md:block" /> for Design Insights
          </h2>

          <p className="text-[#545454] font-medium text-base md:text-xl leading-relaxed max-w-2xl mx-auto">
            Be the first to discover trends, inspirations, and special offers as 
            we bring the world of design directly to your inbox
          </p>

          <div className="pt-6 md:pt-10 flex justify-center w-full">
            <div className="flex flex-col sm:flex-row w-full bg-white rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-50 overflow-hidden">
              
              <div className="flex items-center flex-grow px-5 py-4 lg:py-5">
                <Mail className="w-5 h-5 text-gray-400 mr-4 shrink-0" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full outline-none text-[#1a1a1a] placeholder:text-gray-400 text-[16px]"
                  required
                />
              </div>
              
              <div className='p-1'>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#1e1e1e] text-white px-10 py-4 rounded font-semibold hover:bg-black transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default NewsletterSubscription;