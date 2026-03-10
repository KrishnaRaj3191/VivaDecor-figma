import Image from "next/image";

const ProcessSection = () => {
  return (
    <div className="w-full bg-white">
      
      <section className="mx-auto max-w-[1522px] min-h-auto lg:min-h-[868px] flex flex-col lg:flex-row items-start justify-between px-6 lg:px-[105px] pt-20 lg:pt-[238px] gap-16 lg:gap-0">

        <div className="w-full lg:w-[704px]">
          <h2 className="text-3xl md:text-4xl lg:text-[48px] font-bold text-[#1A1A1A] leading-[1.1] mb-12 lg:mb-20">
            Designing Your Dream in <br className="hidden sm:block" /> Three Simple Steps
          </h2>

          <div className="flex flex-col">
            <div className="relative flex gap-6 lg:gap-8 pb-12 lg:pb-16">
              <div className="absolute left-8 top-16 w-px h-[calc(100%-4rem)] bg-[#E5E5E5]" />
              
              <div className="relative z-10 w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 16.5c1.5 1.26 3.75 1.5 5.25.75m3.75-3.75c.75-1.5.51-3.75-.75-5.25m-9 9l1.5-4.5L16.5 3.5 20.5 7.5l-9.5 11.5-4.5 1.5z" />
                </svg>
              </div>
              <div className="pt-2">
                <h3 className="text-xl lg:text-[24px] font-bold text-[#1A1A1A] mb-3">Start Project</h3>
                <p className="text-base lg:text-[18px] text-[#666666] leading-relaxed max-w-[480px]">
                  Embark on your design adventure by initiating your project. Share your vision and set the stage for a bespoke design experience.
                </p>
              </div>
            </div>

            <div className="relative flex gap-6 lg:gap-8 pb-12 lg:pb-16">
              <div className="absolute left-8 top-16 w-px h-[calc(100%-4rem)] bg-[#E5E5E5]" />
              <div className="relative z-10 w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
                  <circle cx="12" cy="12" r="5" />
                </svg>
              </div>
              <div className="pt-2">
                <h3 className="text-xl lg:text-[24px] font-bold text-[#1A1A1A] mb-3">Craft</h3>
                <p className="text-base lg:text-[18px] text-[#666666] leading-relaxed max-w-[480px]">
                  Collaborate closely to achieve design excellence refining your vision and crafting brilliance into every aspect of your space.
                </p>
              </div>
            </div>

            <div className="flex gap-6 lg:gap-8">
              <div className="relative z-10 w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-[#1A1A1A] flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <div className="pt-2">
                <h3 className="text-xl lg:text-[24px] font-bold text-[#1A11A] mb-3">Execute</h3>
                <p className="text-base lg:text-[18px] text-[#666666] leading-relaxed max-w-[480px]">
                  Witness your vision becoming a reality as we execute the design plan with precision. Celebrate the joy of your newly transformed space.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[698px]">

          <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[760px] rounded-[4px] overflow-hidden">
            <Image
              src="/proc.svg"
              alt="Interior design showcase"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 698px"
              priority
            />
          </div>
        </div>

      </section>
    </div>
  );
};

export default ProcessSection;