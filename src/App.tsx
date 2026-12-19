/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {CalendarPlus, MapPin, ArrowDown} from 'lucide-react';
import kaptaiHeroImg from './assets/images/kaptai_lakeshore_hero_1797697959091.jpg';
import picnicFoodImg from './assets/images/picnic_food_spread_1797697961460.jpg';
import kaptaiBoatImg from './assets/images/kaptai_lake_boat_1797697962412.jpg';
import {FloatingSky} from './components/FloatingSky';
import {HeroLakeScene} from './components/HeroLakeScene';
import {PicnicBasketCountdown} from './components/PicnicBasketCountdown';
import {ContributionCalculator} from './components/ContributionCalculator';
import {ResilientImage} from './components/ResilientImage';
import {FooterHills} from './components/FooterHills';
import {EVENT_CONFIG, downloadEventIcs} from './utils/bengali';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <FloatingSky />

      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/60 bg-[#E3F3FF]/82 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
          <a
            href="#top"
            className="font-display text-base sm:text-xl font-bold text-[#173440] whitespace-nowrap shrink-0 truncate"
          >
            {EVENT_CONFIG.organizer}
          </a>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#345463]"
            aria-label="প্রধান নেভিগেশন"
          >
            <a href="#countdown" className="whitespace-nowrap shrink-0 hover:text-[#173440] transition-colors">
              কাউন্টডাউন
            </a>
            <a href="#spot" className="whitespace-nowrap shrink-0 hover:text-[#173440] transition-colors">
              পিকনিক স্পট
            </a>
            <a href="#invitation" className="whitespace-nowrap shrink-0 hover:text-[#173440] transition-colors">
              আমন্ত্রণ
            </a>
            <a href="#highlights" className="whitespace-nowrap shrink-0 hover:text-[#173440] transition-colors">
              আয়োজন
            </a>
          </nav>

          <a
            href="#contribute"
            className="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-[#E55959] px-4 py-1.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#D14848] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E55959] focus-visible:ring-offset-2"
          >
            অংশগ্রহণ
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* Full-Bleed Animated Kaptai Lake Hero Banner */}
        <section
          id="countdown"
          className="relative w-full overflow-x-clip pt-8 pb-12 sm:pt-12 sm:pb-16 text-center"
        >
          <HeroLakeScene />

          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-sm sm:text-base font-semibold text-[#0F7670] drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
              দিনব্যাপী পিকনিক · {EVENT_CONFIG.dateLabel}
            </p>

            <h1
              className="mx-auto mt-3 max-w-3xl font-display font-extrabold leading-[1.22] tracking-tight text-[#122D38] drop-shadow-[0_2px_10px_rgba(255,255,255,0.78)]"
              style={{
                fontSize: 'clamp(2rem, 5.2vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              {EVENT_CONFIG.headline}
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-[#1F4452] drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]">
              {EVENT_CONFIG.location} — সবুজ পাহাড় আর শান্ত লেকের পাড়ে সারাদিনের আনন্দ, খাওয়া দাওয়া ও আড্ডা।
            </p>

            {/* Open air window so the animated lake, boats & smiling people shine clearly */}
            <div className="mt-10 sm:mt-16">
              <PicnicBasketCountdown />
            </div>
          </div>
        </section>

        {/* Participation & Contribution Form placed directly below the countdown timer */}
        <section
          id="contribute"
          className="mx-auto max-w-5xl px-4 pt-2 pb-10 sm:px-6 sm:pb-12 scroll-mt-20"
        >
          <ContributionCalculator />

          {/* Primary Action + Quiet Anchor Link */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
            <button
              type="button"
              onClick={downloadEventIcs}
              className="inline-flex min-h-[48px] w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#158B84] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shadow-[0_12px_26px_-10px_rgba(21,139,132,0.55)] transition-colors hover:bg-[#0F736D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#158B84] focus-visible:ring-offset-2"
            >
              <CalendarPlus className="h-5 w-5 shrink-0" />
              <span>ক্যালেন্ডারে সেভ করুন</span>
            </button>
            <a
              href="#invitation"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm sm:text-base font-semibold text-[#2A5363] underline decoration-[#98C2CE] underline-offset-4 hover:text-[#173440] whitespace-nowrap transition-colors"
            >
              <span>আমন্ত্রণপত্র পড়ুন</span>
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </section>

        {/* Main Scenic Illustration of the Picnic Spot */}
        <section id="spot" className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 sm:pb-16">
          <div className="overflow-hidden rounded-3xl border border-white/90 bg-white/90 p-2 sm:p-3 shadow-[0_22px_55px_-25px_rgba(28,89,92,0.24)]">
            <ResilientImage
              src={kaptaiHeroImg}
              alt="লেকশোর রিসোর্ট, কাপ্তাইয়ের পিকনিক স্পটের প্যাস্টেল ইলাস্ট্রেশন"
              fallbackTitle="লেকশোর রিসোর্ট, কাপ্তাই"
              aspectClass="aspect-[16/9]"
              className="rounded-[18px] sm:rounded-[20px]"
            />
          </div>

          {/* Unboxed Clean Event Info Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[#CBE4DC] py-5 sm:grid-cols-4 sm:py-6 text-center">
            <div>
              <dt className="text-xs sm:text-sm font-medium text-[#4A6B76]">তারিখ</dt>
              <dd className="mt-1 font-display text-lg sm:text-xl font-bold text-[#173440]">
                ২৬ তারিখ, শনিবার
              </dd>
            </div>
            <div>
              <dt className="text-xs sm:text-sm font-medium text-[#4A6B76]">সময়কাল</dt>
              <dd className="mt-1 font-display text-lg sm:text-xl font-bold text-[#173440]">
                দিনব্যাপী আয়োজন
              </dd>
            </div>
            <div>
              <dt className="text-xs sm:text-sm font-medium text-[#4A6B76]">বেইস ফেয়ার</dt>
              <dd className="mt-1 font-display text-lg sm:text-xl font-bold text-[#E55959]">
                ১০০ টাকা জনপ্রতি
              </dd>
            </div>
            <div>
              <dt className="text-xs sm:text-sm font-medium text-[#4A6B76]">লোকেশন</dt>
              <dd className="mt-1 font-display text-lg sm:text-xl font-bold text-[#158B84]">
                লেকশোর রিসোর্ট, কাপ্তাই
              </dd>
            </div>
          </dl>
        </section>

        {/* Full Invitation Postcard containing exact user copy */}
        <section id="invitation" className="mx-auto max-w-4xl px-4 pb-12 sm:px-6 sm:pb-16">
          <article className="postcard-surface overflow-hidden rounded-3xl border border-[#F0DCC7] shadow-[0_20px_50px_-24px_rgba(128,84,48,0.2)]">
            <div className="gingham-strip h-4 w-full" aria-hidden="true" />
            <div className="px-6 py-8 sm:px-10 sm:py-11">
              <p className="text-xs sm:text-sm font-semibold text-[#C85A4D]">
                আন্তরিক আমন্ত্রণ · {EVENT_CONFIG.organizer}
              </p>

              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold leading-snug text-[#173440]">
                আসসালামু আলাইকুম,
              </h2>

              <p className="mt-5 text-base sm:text-lg leading-[1.85] text-[#274653]">
                আগামী ২৬ তারিখ, শনিবার আব্দুল কাদের ফাউন্ডেশন এর উদ্যোগে দিনব্যাপী পিকনিক এর আয়োজন করা হচ্ছে। আমরা সারাদিন অবস্থান করবো। দুপুরের খাওয়া দাওয়া, প্রচুর ঘুরাঘুরি এবং গল্প হবে। সবাইকে পিকনিকে অংশগ্রহণ করতে বিনীত অনুরোধ রইল।
              </p>

              <p className="mt-4 rounded-2xl bg-[#FFF3DF] px-5 py-4 text-base sm:text-lg leading-[1.8] text-[#5B3D12] border border-[#F5DCB2]">
                পিকনিকের বেইস ফেয়ার <strong className="font-bold text-[#B83B3B]">১০০ টাকা জনপ্রতি</strong> নির্ধারণ করা হলো এবং যারা আরো বেশি কনট্রিবিউট করতে চান তাদের মোস্ট ওয়েলকাম।
              </p>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#EEE0CE] pt-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5 text-[#173440]">
                  <MapPin className="h-5 w-5 shrink-0 text-[#E55959]" aria-hidden="true" />
                  <p className="text-base sm:text-lg font-bold">
                    লোকেশনঃ লেকশোর রিসোর্ট, কাপ্তাই।
                  </p>
                </div>

                <a
                  href={EVENT_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#158B84] px-4 py-2 text-sm font-semibold text-[#158B84] whitespace-nowrap transition-colors hover:bg-[#158B84] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#158B84] focus-visible:ring-offset-2"
                >
                  ম্যাপে লোকেশন দেখুন
                </a>
              </div>
            </div>
            <div className="gingham-strip h-3 w-full" aria-hidden="true" />
          </article>
        </section>

        {/* Two Matching Pastel Illustration Cards */}
        <section id="highlights" className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 sm:pb-16">
          <div className="mb-7 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#173440]">
              সারাদিন যা যা থাকছে
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#42606D]">
              খোলা আকাশ, লেকের বাতাস আর প্রিয় মানুষদের সাথে নির্ভেজাল একটি দিন
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-stretch">
            <article className="flex flex-col overflow-hidden rounded-3xl border border-white/90 bg-white/92 shadow-[0_18px_45px_-24px_rgba(23,52,64,0.18)]">
              <ResilientImage
                src={picnicFoodImg}
                alt="পিকনিকের দুপুরের খাবার, আম, তরমুজ ও চায়ের প্যাস্টেল ইলাস্ট্রেশন"
                fallbackTitle="দুপুরের খাওয়া দাওয়া"
                aspectClass="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#173440]">
                  দুপুরের খাওয়া দাওয়া
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#42606D]">
                  প্রকৃতির ছায়ায় বসে সবার সাথে একসাথে জমজমাট দুপুরের খাবার, ফলমূল আর বিকেলের আড্ডার চা-নাস্তা।
                </p>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden rounded-3xl border border-white/90 bg-white/92 shadow-[0_18px_45px_-24px_rgba(23,52,64,0.18)]">
              <ResilientImage
                src={kaptaiBoatImg}
                alt="কাপ্তাই লেকের শান্ত পানিতে নৌকা ভ্রমণ ও আড্ডার প্যাস্টেল ইলাস্ট্রেশন"
                fallbackTitle="প্রচুর ঘুরাঘুরি ও গল্প"
                aspectClass="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#173440]">
                  প্রচুর ঘুরাঘুরি ও গল্প
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#42606D]">
                  লেকশোর রিসোর্টের চারপাশে ঘুরে বেড়ানো, প্রিয়জনদের সাথে ছবি তোলা, আর সারাদিন প্রাণখুলে গল্প ও স্মৃতিচারণ।
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      {/* Rolling Hills Illustration & Quiet Footer */}
      <footer className="relative z-10 mt-6">
        <FooterHills />
        <div className="bg-[#70C8BE] px-4 pt-3 pb-7 text-center text-[#0D3C3A]">
          <p className="font-display text-lg font-bold">
            {EVENT_CONFIG.organizer}
          </p>
          <p className="mt-0.5 text-sm font-medium text-[#114A47]">
            {EVENT_CONFIG.dateLabel} · {EVENT_CONFIG.location}
          </p>
        </div>
      </footer>
    </div>
  );
}
