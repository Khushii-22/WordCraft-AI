const dummy = [
  'Company One', 'Company Two', 'Company Three', 'Company Four', 'Company Five',
  'Company Six', 'Company Seven', 'Company Eight', 'Company Nine', 'Company Ten'
];

const Trusted = () => (
  <section id="trusted" className="h-screen w-full flex flex-col items-center justify-start pt-32 px-4">
    <h2 className="font-schibsted font-bold text-[34px] leading-[150%] tracking-[0px] text-center text-[#3C1077] mb-12">
      Trusted By Section
    </h2>
    {/* Marquee wrapper */}
    <div className="relative w-full overflow-hidden">
      {/* Gradient fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
      {/* Scrolling track duplicated for seamless loop */}
      <div className="flex whitespace-nowrap animate-slide-ltr" style={{ width: '200%' }}>
        {[...dummy, ...dummy].map((name, i) => (
            <div
              key={i}
              className="mx-6 inline-flex h-32 w-72 flex-col items-center justify-center rounded-2xl bg-white/70 backdrop-blur-sm border border-[#E3E3E3] shadow-sm text-center font-schibsted font-medium text-[#3C1077] text-lg select-none"
          >
            {name}
          </div>
        ))}
      </div>
      {/* Second row with phase offset */}
      <div className="mt-8 flex whitespace-nowrap animate-slide-ltr" style={{ width: '200%', transform: 'translateX(-45%)' }}>
        {[...dummy, ...dummy].map((name, i) => (
          <div
            key={`row2-${i}`}
            className="mx-6 inline-flex h-32 w-72 flex-col items-center justify-center rounded-2xl bg-white/70 backdrop-blur-sm border border-[#E3E3E3] shadow-sm text-center font-schibsted font-medium text-[#3C1077] text-lg select-none"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Trusted;
