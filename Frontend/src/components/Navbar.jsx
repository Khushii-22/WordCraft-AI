import logo from '../assets/Wordcraft AI (1) 1.png';

const Navbar = () => (
  <nav id="navbar" className="fixed top-0 left-0 w-full flex justify-center z-30 mt-[40px]">
    <div className="w-[848.08px] h-[71px] rounded-[12px] px-8 py-[14px] bg-white/80 flex items-center justify-between shadow-sm">
      {/* Logo */}
      <a href="#hero" className="flex items-center h-full">
        <img src={logo} alt="Logo" className="h-full w-auto object-contain" />
      </a>
      {/* Center nav links */}
      <ul className="flex items-center gap-6 font-medium text-black text-[16px] leading-[22px] tracking-[0px] [font-family:'Schibsted_Grotesk',sans-serif]">
        <li><a href="#hero" className="text-black hover:opacity-80">Hero</a></li>
        <li><a href="#trusted" className="text-black hover:opacity-80">Tools</a></li>
        <li><a href="#about" className="text-black hover:opacity-80">Pricing</a></li>
        <li><a href="#services" className="text-black hover:opacity-80">About</a></li>
        <li><a href="#contact" className="text-black hover:opacity-80">Contact Us</a></li>
      </ul>
      {/* Start For Free button */}
      <div>
        <a
          href="#contact"
          className="w-[154px] h-[43px] rounded-full bg-white shadow-[0_1px_4px_0_#2D185D26] flex items-center justify-center text-[15.6px] leading-[25.6px] font-[600] text-black hover:shadow-[0_2px_8px_0_#2D185D26] transition [font-family:'Schibsted_Grotesk',sans-serif]"
        >
          Start For Free
        </a>
      </div>
    </div>
  </nav>
);
export default Navbar;
