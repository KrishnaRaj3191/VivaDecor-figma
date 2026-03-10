import Image from 'next/image';

const Hero = () => {
  return (
    <section className="w-full bg-[#FDFDFD] flex justify-center overflow-hidden py-10 lg:py-0">
      <div className="relative w-full max-w-[1518px] min-h-screen lg:h-[866px] px-6 lg:px-[105px] flex flex-col lg:block">
        
        <div className="relative lg:absolute lg:top-[140px] z-20 mt-10 lg:mt-0">
          <h1 className="text-5xl md:text-7xl lg:text-[133px] font-medium leading-[1.1] lg:leading-[0.9] tracking-tight text-[#1A1A1A] max-w-[933px]">
            Interior Design
          </h1>
          <p className="text-[#545454] text-base md:text-lg leading-[1.6] mt-6 max-w-[600px] lg:max-w-[759px]">
            Step into a world where the art of Interior Design is meticulously crafted to bring together 
            timeless elegance and cutting-edge modern Innovation.
          </p>
          <button className="mt-25 w-full sm:w-[302px] h-[70px] lg:h-[86px] bg-[#1C1C1C] text-white text-lg font-semibold rounded-[4px] hover:bg-black transition-all">
            Start Project
          </button>
        </div>

        <div className="relative mt-16 lg:mt-0 h-[400px] md:h-[600px] lg:h-full lg:static">
          
          <div className="absolute right-0 top-0 lg:top-[120px] lg:left-[1011px] w-[60%] lg:w-[407px] h-[200px] lg:h-[328px] z-10">
            <Image 
              src="/Image1.svg" 
              alt="Interior chair"
              fill
              priority
              className="object-cover rounded-[4px]"
            />
          </div>

          <div className="hidden lg:block absolute border-[2px] border-black z-0 w-[206px] h-[187px] left-[751px] top-[450px] rounded-[4px]" />

          <div className="absolute right-0 lg:right-auto bottom-0 lg:left-[781px] lg:top-[480px] w-[80%] lg:w-[538px] h-[250px] lg:h-[366px] z-20">
            <Image 
              src="/Image2.svg" 
              alt="Sofa setup"
              fill
              className="object-cover rounded-[4px]"
            />
          </div>
        </div>

        <div className="relative lg:absolute lg:bottom-[80px] flex flex-wrap gap-8 md:gap-20 mt-16 mb-10 lg:my-0">
          {[
            { val: "400+", label: "Project Complete" },
            { val: "600+", label: "Satisfied Clients" },
            { val: "100+", label: "Unique Styles" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-4xl md:text-5xl lg:text-[64px] font-light text-[#545454] leading-none">{stat.val}</span>
              <span className="text-[#545454] text-xs md:text-[14px] mt-2 uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="hidden lg:block absolute left-[1247px] top-[695px] w-[151px] h-[151px] z-20">
          <Image src="/rec.svg" alt="Scroll Background" fill />
          <div className="absolute inset-0 flex items-center justify-center top-[-10px]">
             <div className="relative w-[151px] h-[51px]">
                <Image src="/Arrow1.svg" alt="Arrow" fill className="cursor-pointer" />
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;