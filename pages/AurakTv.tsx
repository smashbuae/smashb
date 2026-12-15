import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

export type AurakScreenId = 's1' | 's2' | 's3';

interface TvMenuItem {
  name: string;
  price: number;
}

const S1_BURGERS: TvMenuItem[] = [
  { name: 'Solo Smash', price: 12 },
  { name: 'Duo Smash', price: 17 },
  { name: 'Trio Smash', price: 23 },
  { name: 'Classic Crunch', price: 12 },
  { name: 'Classic Spice', price: 17 },
];

const S1_LOADED_FRIES: TvMenuItem[] = [
  { name: 'Crunch Bomb', price: 10 },
  { name: 'Beefy Bomb', price: 12 },
  { name: 'Fire Bomb', price: 15 },
];

const S1_SANDWICHES: TvMenuItem[] = [
  { name: 'Havana', price: 13 },
  { name: 'Twisted Chick', price: 12 },
];

const S1_MILKSHAKES: TvMenuItem[] = [
  { name: 'Mango Madness', price: 12 },
  { name: 'Coco Crush', price: 12 },
  { name: 'Lotus Loaded', price: 12 },
  { name: 'Oreo Overload', price: 12 },
  { name: 'Choco Melt', price: 12 },
  { name: 'Smash Berry', price: 13 },
];

const S3_MOJITOS: TvMenuItem[] = [
  { name: 'Blue Wave', price: 10 },
  { name: 'Pink Rush', price: 10 },
  { name: 'Violet Vibe', price: 10 },
  { name: 'Mint Rush', price: 10 },
  { name: 'Passion Storm', price: 10 },
  { name: 'Midnight Berry', price: 12 },
];

const S3_FRESH_JUICE: TvMenuItem[] = [{ name: 'Lemon Mint', price: 10 }];

const S3_EXTRAS: TvMenuItem[] = [
  { name: 'SAUCE', price: 2 },
  { name: 'HONEY', price: 2 },
  { name: 'SOFT DRINK', price: 3 },
];

const S2_FEATURED_SLIDES = [
  {
    title: 'TRIO SMASH',
    subtitle: 'TRIPLE BEEF PATTY · CHEESE · CARAMELIZED ONION · SB SAUCE',
    price: '23 AED',
    image: '/images/menu/trio-smash-full.webp',
    accentBg: 'bg-[#FF1C00]',
    accentText: 'text-[#EBE5D0]',
  },
  {
    title: 'DUO SMASH',
    subtitle: 'DOUBLE BEEF PATTY · PICKLES · SB SAUCE · POTATO BUN',
    price: '17 AED',
    image: '/images/menu/duo-smash-full.webp',
    accentBg: 'bg-[#EBE5D0]',
    accentText: 'text-[#432724]',
  },
  {
    title: 'FIRE BOMB',
    subtitle: 'NASHVILLE CHICKEN · CRISPY FRIES · JALAPENOS · SB SAUCE',
    price: '15 AED',
    image: '/images/menu/fire-bomb-full.webp',
    accentBg: 'bg-[#A5C7A5]',
    accentText: 'text-[#432724]',
  },
  {
    title: 'HAVANA',
    subtitle: 'FRENCH BAGUETTE · BEEF PATTY · ROASTED BEEF · MUSTARD SAUCE',
    price: '13 AED',
    image: '/images/menu/havana-full.webp',
    accentBg: 'bg-[#EBE5D0]',
    accentText: 'text-[#432724]',
  },
];

function buildScallopedStarburstPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points: number
): string {
  const step = (Math.PI * 2) / points;
  const pts: string[] = [];

  for (let i = 0; i < points; i++) {
    const a1 = i * step - Math.PI / 2;
    const aMid = a1 + step * 0.5;
    const a2 = (i + 1) * step - Math.PI / 2;

    const x1 = cx + Math.cos(a1) * outerR;
    const y1 = cy + Math.sin(a1) * outerR;
    const xm = cx + Math.cos(aMid) * innerR;
    const ym = cy + Math.sin(aMid) * innerR;
    const x2 = cx + Math.cos(a2) * outerR;
    const y2 = cy + Math.sin(a2) * outerR;

    const ctrlR = innerR * 0.96;
    const cx1 = cx + Math.cos(a1 + step * 0.25) * ctrlR;
    const cy1 = cy + Math.sin(a1 + step * 0.25) * ctrlR;
    const cx2 = cx + Math.cos(a1 + step * 0.75) * ctrlR;
    const cy2 = cy + Math.sin(a1 + step * 0.75) * ctrlR;

    if (i === 0) {
      pts.push(`M ${x1.toFixed(2)} ${y1.toFixed(2)}`);
    }
    pts.push(`Q ${cx1.toFixed(2)} ${cy1.toFixed(2)} ${xm.toFixed(2)} ${ym.toFixed(2)}`);
    pts.push(`Q ${cx2.toFixed(2)} ${cy2.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`);
  }

  return `${pts.join(' ')} Z`;
}

const STARBURST_SVG_PATH = buildScallopedStarburstPath(270, 270, 258, 224, 24);

interface MenuRowsProps {
  items: TvMenuItem[];
  nameWidthClass?: string;
  priceWidthClass?: string;
  rowGapClass?: string;
}

const TvMenuRows: React.FC<MenuRowsProps> = ({
  items,
  nameWidthClass = 'w-[345px]',
  priceWidthClass = 'w-[68px]',
  rowGapClass = 'space-y-[12px]',
}) => (
  <ul className={`relative z-10 ${rowGapClass} list-none m-0 p-0`}>
    {items.map((item) => (
      <li key={item.name} className="flex items-baseline leading-[1.12]">
        <span
          className={`${nameWidthClass} shrink-0 font-primary text-[43px] tracking-[-0.01em] text-[#FF1C00] whitespace-nowrap`}
        >
          {item.name}
        </span>
        <span
          className={`${priceWidthClass} shrink-0 text-right font-primary text-[43px] tracking-[-0.01em] text-[#432724] tabular-nums`}
        >
          {item.price}
        </span>
      </li>
    ))}
  </ul>
);

const Screen1Board: React.FC = () => {
  return (
    <div className="aurak-tv-paper w-[1920px] h-[1080px] px-[64px] py-[48px] grid grid-cols-[908px_844px] gap-[40px] overflow-hidden">
      {/* Left Column: BURGERS + LOADED FRIES */}
      <div className="flex flex-col gap-[36px] h-full">
        {/* BURGERS Card */}
        <section
          aria-label="Burgers"
          className="aurak-tv-card relative h-[530px] px-[52px] pt-[36px] pb-[34px] flex flex-col justify-between overflow-hidden"
        >
          <div>
            <h2 className="font-primary text-[82px] leading-[0.95] text-[#432724] uppercase tracking-[0.01em] mb-[24px]">
              BURGERS
            </h2>
            <TvMenuRows items={S1_BURGERS} nameWidthClass="w-[348px]" priceWidthClass="w-[74px]" rowGapClass="space-y-[14px]" />
          </div>

          <img
            src="/images/menu/trio-smash-full.webp"
            alt="Trio Smash Burger"
            width={420}
            height={420}
            className="pointer-events-none select-none absolute right-[24px] bottom-[34px] w-[382px] h-[382px] object-contain drop-shadow-[0_14px_22px_rgba(67,39,36,0.22)]"
          />
        </section>

        {/* LOADED FRIES Card */}
        <section
          aria-label="Loaded Fries"
          className="aurak-tv-card relative flex-1 px-[52px] pt-[34px] pb-[30px] flex flex-col justify-start overflow-hidden"
        >
          <h2 className="font-primary text-[78px] leading-[0.95] text-[#432724] uppercase tracking-[0.01em] mb-[26px]">
            LOADED FRIES
          </h2>
          <TvMenuRows items={S1_LOADED_FRIES} nameWidthClass="w-[348px]" priceWidthClass="w-[74px]" rowGapClass="space-y-[15px]" />

          <img
            src="/images/menu/fire-bomb-full.webp"
            alt="Loaded Fries"
            width={390}
            height={390}
            className="pointer-events-none select-none absolute right-[28px] bottom-[10px] w-[356px] h-[356px] object-contain drop-shadow-[0_12px_20px_rgba(67,39,36,0.2)]"
          />
        </section>
      </div>

      {/* Right Column: SANDWICHES + MILKSHAKES */}
      <div className="flex flex-col gap-[36px] h-full">
        {/* SANDWICHES Card */}
        <section
          aria-label="Sandwiches"
          className="aurak-tv-card relative h-[352px] px-[48px] pt-[34px] pb-[30px] flex flex-col justify-start overflow-hidden"
        >
          <h2 className="font-primary text-[78px] leading-[0.95] text-[#432724] uppercase tracking-[0.01em] mb-[24px]">
            SANDWICHES
          </h2>
          <TvMenuRows items={S1_SANDWICHES} nameWidthClass="w-[334px]" priceWidthClass="w-[70px]" rowGapClass="space-y-[16px]" />

          <img
            src="/images/menu/havana-full.webp"
            alt="Havana Sandwich"
            width={340}
            height={340}
            className="pointer-events-none select-none absolute right-[20px] bottom-[12px] w-[328px] h-[270px] object-contain drop-shadow-[0_12px_18px_rgba(67,39,36,0.2)]"
          />
        </section>

        {/* MILKSHAKES Card */}
        <section
          aria-label="Milkshakes"
          className="aurak-tv-card relative flex-1 px-[48px] pt-[34px] pb-[28px] flex flex-col justify-start overflow-hidden"
        >
          <h2 className="font-primary text-[78px] leading-[0.95] text-[#432724] uppercase tracking-[0.01em] mb-[24px]">
            MILKSHAKES
          </h2>
          <TvMenuRows items={S1_MILKSHAKES} nameWidthClass="w-[366px]" priceWidthClass="w-[68px]" rowGapClass="space-y-[13px]" />

          <img
            src="/images/menu/oreo-overload-full.webp"
            alt="Oreo Overload Milkshake"
            width={400}
            height={607}
            className="pointer-events-none select-none absolute right-[12px] bottom-[6px] w-[346px] h-[515px] object-contain drop-shadow-[0_14px_20px_rgba(67,39,36,0.22)]"
          />
        </section>
      </div>
    </div>
  );
};

const Screen3Board: React.FC = () => {
  return (
    <div className="aurak-tv-paper w-[1920px] h-[1080px] px-[64px] py-[48px] grid grid-cols-[954px_798px] gap-[40px] overflow-hidden">
      {/* Left Column: MOJITOS + FRESH JUICE */}
      <div className="flex flex-col gap-[36px] h-full">
        {/* MOJITOS Card */}
        <section
          aria-label="Mojitos"
          className="aurak-tv-card relative h-[596px] px-[52px] pt-[38px] pb-[34px] flex flex-col justify-start overflow-hidden"
        >
          <h2 className="font-primary text-[82px] leading-[0.95] text-[#432724] uppercase tracking-[0.01em] mb-[28px]">
            MOJITOS
          </h2>
          <TvMenuRows items={S3_MOJITOS} nameWidthClass="w-[356px]" priceWidthClass="w-[74px]" rowGapClass="space-y-[15px]" />

          {/* Two Layered Mojito Cups (Pink Rush behind Blue Wave) */}
          <img
            src="/images/menu/pink-rush-full.webp"
            alt="Pink Rush Mojito"
            width={400}
            height={606}
            className="pointer-events-none select-none absolute right-[176px] bottom-[34px] w-[268px] h-[412px] object-contain -rotate-[3deg] drop-shadow-[0_12px_18px_rgba(67,39,36,0.18)]"
          />
          <img
            src="/images/menu/blue-wave-full.webp"
            alt="Blue Wave Mojito"
            width={400}
            height={607}
            className="pointer-events-none select-none absolute right-[24px] bottom-[22px] w-[282px] h-[432px] object-contain rotate-[3deg] drop-shadow-[0_14px_22px_rgba(67,39,36,0.24)]"
          />
        </section>

        {/* FRESH JUICE Card */}
        <section
          aria-label="Fresh Juice"
          className="aurak-tv-card relative flex-1 px-[52px] pt-[34px] pb-[28px] flex flex-col justify-start overflow-hidden"
        >
          <h2 className="font-primary text-[78px] leading-[0.95] text-[#432724] uppercase tracking-[0.01em] mb-[34px]">
            FRESH JUICE
          </h2>
          <TvMenuRows items={S3_FRESH_JUICE} nameWidthClass="w-[356px]" priceWidthClass="w-[74px]" rowGapClass="space-y-[12px]" />

          <img
            src="/images/menu/lemon-mint-full.webp"
            alt="Lemon Mint Fresh Juice"
            width={400}
            height={607}
            className="pointer-events-none select-none absolute right-[48px] -bottom-[14px] w-[268px] h-[386px] object-contain drop-shadow-[0_12px_18px_rgba(67,39,36,0.2)]"
          />
        </section>
      </div>

      {/* Right Column: EXTRAS + Add on Soft drinks & fries 6 AED Starburst */}
      <div className="flex flex-col justify-between h-full">
        {/* EXTRAS Card */}
        <section
          aria-label="Extras"
          className="aurak-tv-card relative h-[384px] px-[54px] pt-[38px] pb-[34px] flex flex-col justify-start overflow-hidden"
        >
          <h2 className="font-primary text-[82px] leading-[0.95] text-[#432724] uppercase tracking-[0.01em] mb-[26px]">
            EXTRAS
          </h2>
          <ul className="space-y-[16px] list-none m-0 p-0 w-full">
            {S3_EXTRAS.map((item) => (
              <li key={item.name} className="flex items-baseline justify-between leading-[1.12]">
                <span className="font-primary text-[46px] text-[#FF1C00] uppercase">
                  {item.name}
                </span>
                <span className="font-primary text-[46px] text-[#432724] tabular-nums">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Bottom Right Sage Starburst Add-on Seal */}
        <div className="relative flex-1 flex items-center justify-center pt-[16px]">
          <div className="relative w-[560px] h-[560px] flex items-center justify-center -rotate-[7deg]">
            <svg
              viewBox="0 0 540 540"
              className="absolute inset-0 w-full h-full drop-shadow-[0_12px_20px_rgba(67,39,36,0.12)]"
              aria-hidden="true"
            >
              <path d={STARBURST_SVG_PATH} fill="#A5C7A5" />
            </svg>

            <div className="relative z-10 flex flex-col items-center text-center leading-none px-6 pt-2">
              <span className="font-primary text-[110px] leading-[0.9] text-[#432724] tracking-[-0.01em]">
                Add on
              </span>
              <span className="font-primary text-[58px] leading-[1.02] text-[#432724] mt-[6px]">
                Soft drinks
              </span>
              <div className="flex items-center justify-center gap-[14px] mt-[4px]">
                <span className="font-primary text-[158px] leading-[0.82] text-[#EBE5D0] tabular-nums">
                  6
                </span>
                <div className="flex flex-col items-start text-left leading-none">
                  <span className="font-primary text-[48px] leading-[0.95] text-[#432724]">
                    &amp; fries
                  </span>
                  <span className="font-primary text-[68px] leading-[0.92] text-[#EBE5D0] uppercase mt-[4px]">
                    AED
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Screen2VideoBoard: React.FC = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const customSrc = params.get('src');
  const videoSrc = customSrc || '/videos/aurak-s2.mp4';

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
  }, [videoSrc]);

  useEffect(() => {
    if (videoReady && !videoFailed) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % S2_FEATURED_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [videoReady, videoFailed]);

  const activeSlide = S2_FEATURED_SLIDES[slideIndex];

  return (
    <div className="relative w-[1920px] h-[1080px] overflow-hidden bg-[#EBE5D0]">
      {/* Animated Brand Loop Showcase (active immediately & acts as seamless fallback until /videos/aurak-s2.mp4 is uploaded) */}
      <div
        className={`w-full h-full aurak-tv-paper px-[76px] py-[58px] flex flex-col justify-between transition-opacity duration-500 ${
          videoReady && !videoFailed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {/* Top Brand Strip */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[28px]">
            <img
              src="/logos/smashb-logo-1.svg"
              alt="Smash B Logo"
              width={132}
              height={132}
              className="w-[128px] h-[128px] object-contain"
            />
            <div>
              <p className="font-primary text-[34px] text-[#FF1C00] uppercase leading-none">
                AURAK · RAS AL KHAIMAH
              </p>
              <h1 className="font-primary text-[84px] text-[#432724] uppercase leading-[0.95] mt-[6px]">
                STAY SMASHIN&apos;.
              </h1>
            </div>
          </div>

          <div className="aurak-tv-card px-[44px] py-[22px] text-center">
            <p className="font-primary text-[28px] text-[#432724] uppercase leading-none">
              BURGERS FROM
            </p>
            <p className="font-primary text-[64px] text-[#FF1C00] uppercase leading-none mt-[4px]">
              12 AED
            </p>
          </div>
        </div>

        {/* Center Featured Dish Motion Stage */}
        <div className="aurak-tv-card relative flex-1 my-[34px] px-[72px] py-[48px] grid grid-cols-[1.08fr_0.92fr] items-center gap-[40px] overflow-hidden">
          <div className="flex flex-col items-start justify-center z-10">
            <span
              className={`inline-block font-primary text-[30px] px-[26px] py-[10px] rounded-[18px] border-[3px] border-[#432724] uppercase mb-[22px] ${activeSlide.accentBg} ${activeSlide.accentText}`}
            >
              100% HALAL · MADE FRESH TO ORDER
            </span>
            <h2 className="font-primary text-[118px] leading-[0.9] text-[#FF1C00] uppercase">
              {activeSlide.title}
            </h2>
            <p className="font-secondary font-bold text-[34px] leading-[1.28] text-[#432724] mt-[22px] max-w-[780px] uppercase">
              {activeSlide.subtitle}
            </p>
            <div className="mt-[34px] inline-flex items-baseline gap-[24px] bg-[#432724] text-[#EBE5D0] px-[38px] py-[16px] rounded-[24px]">
              <span className="font-primary text-[62px] leading-none text-[#EBE5D0] tabular-nums">
                {activeSlide.price}
              </span>
              <span className="font-primary text-[32px] leading-none text-[#A5C7A5] uppercase">
                +6 AED FRIES &amp; DRINK
              </span>
            </div>
          </div>

          <div className="relative h-full flex items-center justify-center">
            <div className="absolute w-[470px] h-[470px] rounded-full bg-[#EBE5D0] border-[4px] border-[#432724]" />
            <img
              key={activeSlide.title}
              src={activeSlide.image}
              alt={activeSlide.title}
              width={560}
              height={560}
              className="relative z-10 w-[520px] h-[520px] object-contain drop-shadow-[0_24px_30px_rgba(67,39,36,0.28)]"
            />
          </div>
        </div>

        {/* Bottom Info Strip */}
        <div className="flex items-center justify-between font-primary text-[36px] text-[#432724] uppercase tracking-[0.02em]">
          <span>DINE IN · TAKEAWAY · TALABAT</span>
          <span className="text-[#FF1C00]">OPEN DAILY 1:00 PM – 12:00 AM</span>
        </div>
      </div>

      {/* Autoplay Looping Fullscreen Video Slot (plays seamlessly once /videos/aurak-s2.mp4 is uploaded or ?src= is passed) */}
      {!videoFailed && (
        <video
          key={videoSrc}
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            videoReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      )}
    </div>
  );
};

interface AurakTvProps {
  screen: AurakScreenId;
}

const AurakTv: React.FC<AurakTvProps> = ({ screen }) => {
  const location = useLocation();
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateScale = () => {
      const el = stageRef.current;
      if (!el) return;
      const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
      el.style.transform = `scale(${scale})`;
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [screen]);

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#EBE5D0] flex items-center justify-center select-none">
      <SeoHead pathname={location.pathname} />
      <div
        ref={stageRef}
        className="w-[1920px] h-[1080px] shrink-0 origin-center"
      >
        {screen === 's1' && <Screen1Board />}
        {screen === 's2' && <Screen2VideoBoard />}
        {screen === 's3' && <Screen3Board />}
      </div>
    </div>
  );
};

export default AurakTv;
