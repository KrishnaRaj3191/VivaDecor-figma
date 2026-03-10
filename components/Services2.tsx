
const InteriorSection = () => {
  return (
    <div className="container mx-auto px-4 lg:px-[106px]">
      <section className="mt-20 lg:mt-[240px] flex flex-col lg:flex-row items-center lg:items-start bg-white gap-10 lg:gap-0">
        
        
        <div className="flex-shrink-0 w-full lg:w-auto">
          <img 
            src="/sect.svg" 
            alt="Interior Design" 
            className="w-full h-auto lg:w-[711px] lg:h-[711px] object-cover rounded-[4px]"
          />
        </div>

        
        <div className="flex flex-col lg:ml-[102px] w-full lg:max-w-[704px]">
          
          
          <h2 className="text-4xl md:text-5xl lg:text-[58px] font-semibold font-inter leading-tight lg:leading-[100%] text-[#1a1a1a] lg:h-[140px] flex items-center">
            Designing Your Dream <br className="hidden md:block" /> With Brilliance
          </h2>
          
          
          <p className="mt-6 lg:mt-[50px] text-[#4A4A4A] text-lg lg:text-[20px] leading-relaxed lg:leading-[1.6] max-w-[722px]">
            Elevate your spaces with bespoke interior designs that reflect your 
            unique style and aspirations, crafted with precision and brilliance 
            for an unforgettable living experience.
          </p>

          <div className="mt-8 lg:mt-12 w-full border-t border-gray-200 lg:border-t-0">
            <div className="flex justify-between items-center py-6 lg:py-8">
              <span className="text-lg lg:text-[22px] font-semibold text-[#1a1a1a] pr-4">
                Living Room Interior Design
              </span>
              <span className="text-2xl font-light text-gray-400">+</span>
            </div>
            
            <div className="flex justify-between items-center py-6 lg:py-8 border-t border-b border-gray-200">
              <span className="text-lg lg:text-[22px] font-semibold text-[#1a1a1a] pr-4">
                Commercial Office Room Interior Design
              </span>
              <span className="text-2xl font-light text-gray-400">+</span>
            </div>
          </div>

          <button className="mt-10 lg:mt-[55px] rounded bg-[#1a1a1a] text-white px-10 lg:px-12 py-4 lg:py-5 w-full sm:w-fit text-lg font-medium hover:bg-black transition-colors">
            Learn More
          </button>
        </div>

      </section>
    </div>
  );
};

export default InteriorSection;