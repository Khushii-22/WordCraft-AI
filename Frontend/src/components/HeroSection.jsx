import bg from '../assets/homepagebackground.png';

const HeroSection = () => (
  <section
    id="hero"
    className="relative h-screen w-full bg-cover bg-center bg-no-repeat block"
    style={{ backgroundImage: `url(${bg})` }}
  >
      {/* Hero Headline & Content */}
  <div className="text-center pt-[90px] px-4">
        <h1 className="font-schibsted font-extrabold text-[44px] leading-[140%] mt-13 bg-gradient-to-r from-[#00D1FF] from-5% to-[#9E00FF] to-95% bg-clip-text text-transparent">
          AI Tools for Engineering Resumes,<br /> Projects, and More.
        </h1>
        {/* Hero Subtitle */}
        <p className="font-source-sans font-medium text-[24px] leading-[140%] text-[#666666] mt-6">
          Create perfect resumes, project reports, SOPs, and GitHub <br /> readmes — in minutes.
        </p>
        <a
          href="#"
          className="group relative mt-8 mx-auto block w-[240px] h-[60px] overflow-hidden rounded-full border border-[#3C1077] font-semibold font-schibsted text-[#3C1077] shadow-md transition-shadow duration-500 hover:shadow-lg"
        >
          {/* Diagonal fill: scaled skewed layer growing from bottom-right to full */}
          <span
            className="absolute inset-0 z-0 origin-bottom-right scale-0 skew-x-[-25deg] bg-gradient-to-r from-[#00D1FF] to-[#9E00FF] transition-transform duration-500 ease-out group-hover:scale-125 group-hover:skew-x-0"
          />
          <span className="relative z-10 flex h-full w-full items-center justify-center transition-colors duration-500 group-hover:text-white">
            Start for Free →
          </span>
        </a>
      </div>
  </section>
);
export default HeroSection;
