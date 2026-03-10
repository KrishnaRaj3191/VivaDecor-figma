import Image from 'next/image';

export default function Services() {
  return (
    <section className="w-full bg-[#FDFDFD] flex justify-center overflow-hidden mt-20 lg:mt-[173px]">
      
      <div className="relative w-full max-w-[1522px] px-6 lg:px-[105px] min-h-[352px] flex flex-col justify-center py-12 lg:py-0">
        
        <div className="flex items-center gap-4 lg:gap-6 mb-12 lg:mb-16">
          <div className="w-12 lg:w-[82px] h-[2px] bg-[#1A1A1A]" /> 
          <h2 className="text-4xl md:text-5xl lg:text-[58px] font-medium text-[#1A1A1A] leading-none">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 lg:w-[72px] lg:h-[70px] flex-shrink-0">
                <Image src="/mini.svg" alt="Lighting Icon" fill className="object-contain" />
              </div>
              <h3 className="text-2xl lg:text-[30px] font-semibold text-[#1A1A1A] leading-tight">
                Lighting Design
              </h3>
            </div>
            <p className="text-lg lg:text-[22px] font-medium text-[#545454] leading-[1.6] max-w-[380px]">
              Achieve the perfect balance of ambient, task, and accent lighting for a functional atmosphere
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 lg:w-[72px] lg:h-[70px] flex-shrink-0">
                <Image src="/mini2.svg" alt="Interior Icon" fill className="object-contain" />
              </div>
              <h3 className="text-2xl lg:text-[30px] font-semibold text-[#1A1A1A] leading-tight">
                Interior Design
              </h3>
            </div>
            <p className="text-lg lg:text-[22px] font-medium text-[#545454] leading-[1.6] max-w-[380px]">
              From concept to completion, we oversee every detail to bring your vision to life efficiently
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 lg:w-[72px] lg:h-[70px] flex-shrink-0">
                <Image src="/mini3.svg" alt="Outdoor Icon" fill className="object-contain" />
              </div>
              <h3 className="text-2xl lg:text-[30px] font-semibold text-[#1A1A1A] leading-tight">
                Outdoor Design
              </h3>
            </div>
            <p className="text-lg lg:text-[22px] font-medium text-[#545454] leading-[1.6] max-w-[380px]">
              Celebrate the changing seasons with our seasonal outdoor decor services
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}