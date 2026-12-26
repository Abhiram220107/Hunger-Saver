import React, { useEffect, useState } from 'react';

const impactImages = [
  '/assets/images/real1.png',
  '/assets/images/real2.png',
  '/assets/images/real3.png',
  '/assets/images/real4.jpeg',
  '/assets/images/real5.jpeg',
  '/assets/images/real6.jpeg',
  '/assets/images/real7.jpeg',
  '/assets/images/real8.jpeg',
  '/assets/images/real9.png',
  '/assets/images/real10.jpeg',
];

const RealImpactSlider = () => {
  const [centerIndex, setCenterIndex] = useState(0);
  const totalImages = impactImages.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCenterIndex((prev) => (prev + 1) % totalImages);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalImages]);

  const getIndices = () => {
    const center = centerIndex;
    const left = (center - 1 + totalImages) % totalImages;
    const right = (center + 1) % totalImages;
    return { left, center, right };
  };

  const { left, center, right } = getIndices();

  return (
    <section className="relative py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/80 to-black/90 opacity-90" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3 sm:mb-4">
            Real <span className="text-[#EAA640]">Community Impact</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto">
            Glimpses from real HungrySaver donation drives, food distributions, and community support activities.
          </p>
        </div>

        {/* Dedicated body for the three-image carousel (no overlap with headings) */}
        <div className="w-full bg-black/40 border border-white/10 rounded-3xl px-3 sm:px-6 md:px-8 py-6 sm:py-8 mt-6 shadow-[0_18px_40px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="w-full flex items-center justify-between h-[180px] sm:h-[220px] md:h-[260px] lg:h-[280px] gap-3 sm:gap-4">
            {/* Left image (hidden on mobile) */}
            <div className="hidden md:flex justify-start flex-1">
              <div className="relative h-[70%] rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-black/60 w-full max-w-xs flex items-center justify-center">
                <img
                  src={impactImages[left]}
                  alt="HungrySaver real community impact"
                  className="block h-full w-auto object-contain mx-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Center image */}
            <div className="flex justify-center flex-[1.3]">
              <div className="relative h-[90%] rounded-3xl overflow-hidden shadow-2xl border border-[#EAA640]/70 bg-black/80 w-full max-w-xl flex items-center justify-center mx-1 sm:mx-2">
                <img
                  src={impactImages[center]}
                  alt="HungrySaver real community impact"
                  className="block h-full w-auto object-contain mx-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Right image (hidden on mobile) */}
            <div className="hidden md:flex justify-end flex-1">
              <div className="relative h-[70%] rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-black/60 w-full max-w-xs ml-auto flex items-center justify-center">
                <img
                  src={impactImages[right]}
                  alt="HungrySaver real community impact"
                  className="block h-full w-auto object-contain mx-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealImpactSlider;

