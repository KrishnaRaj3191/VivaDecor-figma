const Navbar = () => {
  return (
    <header className="w-full bg-white mt-[45px]">
      <div className="max-w-[1517px] mx-auto h-[60px] flex items-center justify-between px-4 md:px-[106px]">
        
        <div className="flex items-center">
          
          <div className="relative w-[177px] h-[48px] flex items-center justify-center">
            <img
              src="/logooo.svg"
              alt="frame"
              className="absolute inset-0 h-full w-full object-contain"
            />
            
          </div>

          
        </div>

        <ul className="hidden md:flex items-center gap-[60px]">
          <li className="text-[22px] font-semibold text-[rgba(31,31,31,1)] cursor-pointer">
            Home
          </li>
          <li className="text-[22px] font-semibold text-[rgba(30,30,30,0.7)] cursor-pointer">
            Services
          </li>
          <li className="text-[22px] font-semibold text-[rgba(30,30,30,0.7)] cursor-pointer">
            Contact
          </li>
          <li className="text-[22px] font-semibold text-[rgba(30,30,30,0.7)] cursor-pointer">
            Support
          </li>
        </ul>

        <button className="hidden md:block cursor-pointer bg-[#1F1F1F] text-white h-[60px] w-[176px] rounded-md text-[20px] font-semibold hover:bg-gray-800 transition">
          Sign Up
        </button>

        <div className="md:hidden text-2xl cursor-pointer">
          ☰
        </div>

      </div>
    </header>
  );
};

export default Navbar;