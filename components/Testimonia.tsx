import Image from "next/image";

export default function TestimonialSection() {
  return (
    <section className="w-full mt-[120px] lg:mt-[218px] lg:-mb-[206px] bg-white pb-[60px] lg:pb-[100px]">
      
      <div className="max-w-[1518px] mx-auto px-5 sm:px-10 lg:px-[105px]">
        
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
          
          <div className="w-full lg:w-[720px] lg:h-[420px] relative">
            <Image
              src="/test.svg"
              alt="Interior"
              width={720}
              height={420}
              className="rounded-[6px] object-cover w-full h-auto"
            />

            <div className="flex gap-4 mt-6 lg:-mt-[200px]">
              <button className="p-4 bg-white rounded-md shadow-sm cursor-pointer">
                ←
              </button>
              <button className="p-4 bg-white rounded-md shadow-sm cursor-pointer">
                →
              </button>
            </div>
          </div>

          <div className="w-full max-w-[711px] pt-6 lg:pt-10">
            <h2 className="text-[32px] sm:text-[42px] lg:text-[58px] lg:-mt-[40px] font-semibold text-gray-800 leading-[42px] sm:leading-[52px] lg:leading-[68px] text-center lg:text-left">
              What Our Customers Say About Us
            </h2>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 lg:gap-[30px] mt-12 lg:-mt-[180px] justify-center lg:justify-end relative z-10">
          
          <div className="w-full sm:w-[48%] lg:w-[500px]">
            <Image
              src="/ts1.svg"
              alt="Testimonial 1"
              width={500}
              height={550}
              className="w-full h-auto lg:-mt-[80px] lg:-ml-[90px] shadow-xl"
            />
          </div>

          <div className="w-full sm:w-[48%] lg:w-[500px]">
            <Image
              src="/ts2.svg"
              alt="Testimonial 2"
              width={500}
              height={550}
              className="w-full h-auto lg:-mt-[80px] lg:-ml-[90px] shadow-xl"
            />
          </div>

        </div>

      </div>
    </section>
  );
}