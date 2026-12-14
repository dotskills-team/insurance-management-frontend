"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Hind_Siliguri } from "next/font/google";
import {
  Baby,
  BedDouble,
  BriefcaseMedical,
  Clock,
  FlaskConical,
  HandCoins,
  Headset,
  Hospital,
  Pill,
  HeartHandshake,
  Lock,
  ShieldCheck,
  Stethoscope,
  UsersRound,
  Video,
  type LucideIcon,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const bangla = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["500", "600", "700"],
  variable: "--font-hero-bn",
});

/*
 * The banners are designed on a 1693x929 artboard.
 * The background spans the full screen width; text stays inside the same
 * max-w-7xl container as the other sections and is sized in `cqw` of it.
 * lg and up: anything attached to the picture (`overlay`) lives in an artboard
 * pinned to the right edge, like the image. Below lg: text over the background.
 * The *-xl images are the clean banners extended to the left for wide screens.
 */

const container = "mx-auto h-full w-full max-w-7xl lg:px-6";

function Frame({
  image,
  alt,
  priority,
  bg,
  fade,
  children,
  overlay,
  footer,
  focus,
  mobileHeight = "h-[78%]",
}: {
  image: string;
  alt: string;
  priority?: boolean;
  bg: string;
  fade: string;
  children: ReactNode;
  overlay?: ReactNode;
  footer?: ReactNode;
  /** object-position below lg, to keep the subject on a narrow screen */
  focus: string;
  /** height of the picture below lg, measured from the bottom of the slide */
  mobileHeight?: string;
}) {
  return (
    <div className={`relative flex h-full flex-col overflow-hidden ${bg}`}>
      <div className={`absolute inset-x-0 bottom-0 lg:inset-0 lg:h-full ${mobileHeight}`}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 1920px, 260vw"
          priority={priority}
          className={`object-cover object-right-bottom ${focus}`}
        />
        <div className={`absolute inset-x-0 top-0 h-1/2 bg-linear-to-b to-transparent lg:hidden ${fade}`} />
      </div>

      <div className="relative flex-1 pb-52 sm:pb-56 lg:static lg:pb-0">
        {overlay && (
          <div className="@container pointer-events-none absolute inset-0 z-20 lg:left-auto lg:aspect-[1693/929]">
            {overlay}
          </div>
        )}

        <div className={`relative z-10 ${container}`}>
          <div className="@container relative lg:aspect-[1693/929]">
            <div className="flex flex-col items-center px-5 pt-8 text-center sm:px-10 lg:absolute lg:top-[5%] lg:left-0 lg:items-start lg:p-0 lg:text-left">
              {children}
            </div>
          </div>
        </div>
      </div>

      {footer && (
        <div className="relative z-10 lg:absolute lg:inset-0">
          <div className={container}>
            <div className="@container relative h-full">{footer}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2 lg:gap-[0.8cqw]">
      <Image
        src="/assets/shurokkha-logo-1.png"
        alt=""
        width={120}
        height={120}
        className="size-12 sm:size-14 lg:size-[6.4cqw]"
      />
      <div className="text-left">
        <p className="text-2xl leading-none font-extrabold tracking-tight text-[#0d4780] sm:text-3xl lg:text-[3cqw]">
          SUROKKHA
        </p>
        <p className="mt-1 text-[10px] leading-none font-semibold text-slate-900 sm:text-xs lg:mt-[0.4cqw] lg:text-[1.05cqw]">
          Secure Today, Protect Tomorrow
        </p>
      </div>
    </div>
  );
}

function Bubble({ icon: Icon, className, children }: { icon: LucideIcon; className: string; children: ReactNode }) {
  return (
    <div
      className={`absolute flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs leading-tight font-semibold text-white shadow-lg sm:text-sm lg:gap-[0.7cqw] lg:rounded-[0.8cqw] lg:px-[1.5cqw] lg:py-[1.1cqw] lg:text-[1.35cqw] ${className}`}
    >
      <Icon className="size-4 sm:size-5 lg:size-[2.6cqw]" />
      <span>{children}</span>
      <span className="absolute top-full left-5 size-0 border-x-8 border-t-8 border-x-transparent border-t-inherit lg:left-[2cqw] lg:border-x-[0.8cqw] lg:border-t-[0.9cqw]" />
    </div>
  );
}

const videoPerks: { icon: LucideIcon; label: string }[] = [
  { icon: Video, label: "সহজ ভিডিও কল" },
  { icon: Lock, label: "নিরাপদ ও গোপনীয়" },
  { icon: Clock, label: "যেকোনো সময়, যেকোনো জায়গায়" },
];

const pregnancyCosts: { icon: LucideIcon; label: string }[] = [
  { icon: BriefcaseMedical, label: "হাসপাতাল খরচ" },
  { icon: BedDouble, label: "ডেলিভারি খরচ" },
  { icon: FlaskConical, label: "টেস্ট ও মেডিসিন খরচ" },
  { icon: UsersRound, label: "নিরাপত্তা ও সহায়তা" },
];

const services: { icon: LucideIcon; label: ReactNode }[] = [
  { icon: Headset, label: <>২৪/৭<br />টেলিমেডিসিন</> },
  { icon: Hospital, label: <>অধিভুক্ত<br />হাসপাতাল ও<br />ডায়াগনস্টিক<br />ডিসকাউন্ট</> },
  { icon: HandCoins, label: <>হাসপাতাল<br />বিল পেমেন্ট</> },
  { icon: Baby, label: <>প্রেগন্যান্সি<br />কেয়ার</> },
  { icon: ShieldCheck, label: <>লাইফ<br />কভারেজ</> },
];

function DoctorSlide() {
  return (
    <Frame
      image="/assets/hero/hero-bg-1-xl.webp"
      alt="Patient on a video call with a doctor"
      focus="max-lg:object-[84%_100%]"
      bg="bg-[#f3f8fb]"
      fade="from-[#f3f8fb]"
      overlay={
        <>
          <Bubble icon={ShieldCheck} className="max-lg:!hidden border-[#0d4780] bg-[#0d4780] lg:top-[13.5%] lg:bottom-auto lg:left-[52.8%]">
            নিরাপদ
          </Bubble>
          <Bubble icon={Stethoscope} className="max-lg:!hidden border-[#4a83c4] bg-[#4a83c4] lg:top-[17.5%] lg:bottom-auto lg:left-[68%]">
            বিশেষজ্ঞ<br />ডাক্তার
          </Bubble>
          <div className="absolute bottom-8 left-[4%] flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 shadow-xl lg:top-[53.5%] lg:bottom-auto lg:left-[70.8%] lg:gap-[0.8cqw] lg:rounded-[1.1cqw] lg:px-[1.1cqw] lg:py-[1cqw]">
            <span className="grid size-9 place-items-center rounded-full bg-[#27a24a] text-base font-bold text-white lg:size-[4.8cqw] lg:text-[2.2cqw]">
              ৳0
            </span>
            <span className="text-left text-sm leading-tight font-extrabold lg:text-[1.8cqw]">
              <span className="block text-[#27a24a]">100%</span>
              <span className="block text-[#0d4780]">FREE</span>
            </span>
          </div>
        </>
      }
      footer={
        <ul className="relative z-10 flex flex-wrap justify-center gap-x-5 gap-y-2 bg-linear-to-t from-[#094583] from-60% to-[#094583]/40 px-4 pt-3 pb-10 text-sm font-semibold text-white lg:absolute lg:right-0 lg:bottom-[5%] lg:flex-nowrap lg:gap-0 lg:divide-x lg:divide-white/30 lg:bg-none lg:p-0 lg:text-[1.35cqw]">
          {videoPerks.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 lg:gap-[0.7cqw] lg:px-[1.6cqw] lg:last:pr-0">
              <Icon className="size-4 lg:size-[2.2cqw]" />
              {label}
            </li>
          ))}
        </ul>
      }
    >
      <Logo />
      <h2 className="mt-5 flex flex-col items-center leading-[1.15] font-extrabold text-[#0d4780] lg:mt-[3cqw] lg:items-start">
        <span className="text-xl sm:text-2xl lg:text-[2.5cqw]">
          Surokkha health <span className="text-slate-900">a</span>
        </span>
        <span className="text-xl font-bold text-slate-900 sm:text-2xl lg:text-[2.3cqw]">pacchen</span>
        <span className="text-4xl leading-none text-[#27a24a] sm:text-5xl lg:mt-[0.6cqw] lg:text-[5.2cqw]">FREE</span>
        <span className="text-4xl leading-none sm:text-5xl lg:text-[5.4cqw]">DOCTOR</span>
        <span className="text-3xl text-[#27a24a] sm:text-4xl lg:text-[3.5cqw]">পরামর্শ</span>
      </h2>
      <p className="mt-3 mb-4 text-base font-semibold text-slate-900 sm:text-lg lg:mt-[1.2cqw] lg:mb-0 lg:text-[1.6cqw] lg:leading-[1.5]">
        ঘরে বসেই বিশেষজ্ঞ ডাক্তারের সাথে কথা বলুন,
        <br />
        একদম <span className="text-[1.35em] font-bold text-[#27a24a]">ফ্রি!</span>
      </p>
    </Frame>
  );
}

function PregnancySlide() {
  return (
    <Frame
      image="/assets/hero/hero-bg-2-xl.webp"
      alt="Mother holding her newborn baby in hospital"
      focus="max-lg:object-[88%_100%]"
      bg="bg-[#f6f9fe]"
      fade="from-[#f6f9fe]"
      footer={
        <ul className="relative z-10 grid grid-cols-2 gap-3 bg-linear-to-t from-[#094583] from-50% to-transparent px-4 pt-3 pb-10 text-left text-xs font-semibold text-slate-900 sm:grid-cols-4 sm:text-sm lg:absolute lg:top-[76%] lg:left-0 lg:flex lg:gap-0 lg:divide-x lg:divide-slate-300 lg:rounded-[1.5cqw] lg:bg-white lg:bg-none lg:px-[0.8cqw] lg:py-[1.4cqw] lg:text-[1.3cqw] lg:shadow-xl">
          {pregnancyCosts.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 rounded-lg bg-white p-2 lg:gap-[0.9cqw] lg:rounded-none lg:bg-transparent lg:px-[1.2cqw] lg:py-0 lg:whitespace-nowrap">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#27a24a] text-white lg:size-[3.2cqw]">
                <Icon className="size-4 lg:size-[1.8cqw]" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      }
    >
      <Logo />
      <h2 className="mt-5 mb-4 flex flex-col items-center leading-[1.2] font-extrabold text-[#0d4780] lg:mt-[2.8cqw] lg:mb-0 lg:items-start">
        <span className="text-2xl sm:text-3xl lg:text-[2.9cqw]">
          Surokkha <span className="text-[#27a24a]">Health</span> <span className="text-slate-900">থেকে</span>
        </span>
        <span className="text-xl font-bold text-slate-900 sm:text-2xl lg:text-[2.3cqw]">পাচ্ছেন</span>
        <span className="flex items-center gap-2 text-5xl sm:text-6xl lg:gap-[1.2cqw] lg:text-[5.8cqw]">
          Pregnancy
          <span className="grid size-9 place-items-center rounded-full bg-[#27a24a] text-sm text-white lg:size-[3.9cqw] lg:text-[1.7cqw]">
            এর
          </span>
        </span>
        <span className="text-3xl text-[#3fb460] sm:text-4xl lg:text-[3.8cqw]">জরুরি সময়ে</span>
        <span className="flex items-center gap-2 text-2xl sm:text-3xl lg:gap-[0.8cqw] lg:text-[2.6cqw]">
          <span className="rounded-md bg-[#1f9c46] px-3 text-white lg:rounded-[0.6cqw] lg:px-[1cqw]">Pregnancy</span>
          <span className="text-slate-900">এর</span>
        </span>
        <span className="text-5xl sm:text-6xl lg:text-[5.6cqw]">খরচ</span>
      </h2>
    </Frame>
  );
}

// payment-logo.svg is one row of 24 logos; show it as two rows of 12.
function PaymentRow({ position }: { position: string }) {
  return (
    <div
      aria-hidden
      className={`aspect-[2060/190] w-full bg-[url(/assets/payment/payment-logo.svg)] bg-[length:200%_auto] bg-no-repeat ${position}`}
    />
  );
}

function ServiceSlide() {
  return (
    <Frame
      image="/assets/hero/hero-bg-3-xl.webp"
      alt="Smiling family sitting together"
      focus="max-lg:object-[97%_100%]"
      mobileHeight="h-[50%]"
      bg="bg-[#cdf3f9]"
      fade="from-[#cdf3f9]"
    >
      <div className="flex items-stretch overflow-hidden rounded-lg text-xl font-bold text-white sm:text-2xl lg:rounded-[0.7cqw] lg:text-[2.1cqw]">
        <span className="bg-[#0d4780] px-3 py-1 lg:px-[1cqw] lg:py-[0.4cqw]">SUROKKHA</span>
        <span className="grid place-items-center bg-white px-1.5 lg:px-[0.5cqw]">
          <Image src="/assets/shurokkha-logo-1.png" alt="" width={120} height={120} className="size-8 lg:size-[3.2cqw]" />
        </span>
        <span className="bg-[#1f9c46] px-3 py-1 lg:px-[1cqw] lg:py-[0.4cqw]">হেলথ</span>
      </div>

      <div className="mt-4 flex w-full flex-col items-center lg:mt-[2cqw] lg:w-[72cqw] lg:flex-row lg:items-start lg:gap-[1.2cqw]">
        <h2 className="text-4xl leading-[1.25] font-bold text-[#0d4780] sm:text-5xl lg:mt-[1.5cqw] lg:w-[28cqw] lg:shrink-0 lg:text-left lg:text-[4.4cqw] lg:leading-[1.35]">
          ডিজিটাল হেলথ <br className="hidden lg:block" />
          সার্ভিস
        </h2>
        <ul className="mt-4 flex flex-wrap justify-center gap-y-3 lg:mt-0 lg:flex-nowrap lg:divide-x lg:divide-[#0d4780]/25">
          {services.map(({ icon: Icon, label }, index) => (
            <li key={index} className="flex w-1/3 flex-col items-center gap-1.5 px-1 sm:w-1/5 lg:w-[7.5cqw] lg:gap-[0.8cqw] lg:px-[0.3cqw]">
              <span className="grid size-11 place-items-center rounded-xl sm:size-14 border border-[#27a24a]/60 bg-white/70 text-[#0d4780] lg:size-[6.4cqw] lg:rounded-[0.9cqw]">
                <Icon className="size-6 sm:size-7 lg:size-[3.6cqw]" />
              </span>
              <span className="text-center text-xs leading-tight font-bold text-[#0d4780] lg:text-[1.05cqw]">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 mb-4 w-full max-w-xl lg:mt-[1.5cqw] lg:mb-0 lg:ml-0 lg:w-[60cqw] lg:max-w-none">
        <p className="relative z-10 mx-auto w-fit rounded-md border border-[#27a24a]/50 bg-white px-4 text-sm font-bold text-[#0d4780] lg:rounded-[0.6cqw] lg:px-[2cqw] lg:text-[1.4cqw]">
          পেমেন্ট পার্টনার
        </p>
        <div className="-mt-2 rounded-2xl border border-[#27a24a]/50 bg-white px-3 pt-4 pb-2 lg:-mt-[0.6cqw] lg:rounded-[1.6cqw] lg:px-[1.5cqw] lg:pt-[1.3cqw] lg:pb-[0.6cqw]">
          <p className="mx-auto mb-1 flex w-fit items-center gap-2 rounded-md bg-[#0d4780] px-6 py-0.5 text-sm font-bold tracking-wide text-white lg:gap-[0.6cqw] lg:rounded-[0.5cqw] lg:px-[3cqw] lg:text-[1.4cqw]">
            <Lock className="size-3.5 lg:size-[1.4cqw]" />
            SSL COMMERZ
          </p>
          <span className="sr-only">Visa, Mastercard, bKash, Nagad, Rocket and other payment methods</span>
          <PaymentRow position="bg-left" />
          <PaymentRow position="bg-right" />
        </div>
      </div>
    </Frame>
  );
}

function DiscountCard({
  icon: Icon,
  place,
  percent,
  color,
  className,
}: {
  icon: LucideIcon;
  place: string;
  percent: string;
  color: "blue" | "green";
  className: string;
}) {
  const text = color === "blue" ? "text-[#0d4780]" : "text-[#1f8a43]";
  const fill = color === "blue" ? "bg-[#0d4780]" : "bg-[#1f8a43]";
  const border = color === "blue" ? "border-[#0d4780]/30" : "border-[#1f8a43]/50";

  return (
    <div className={`relative flex flex-col items-center rounded-xl border-2 bg-white/95 px-2 py-2 shadow-xl lg:absolute lg:top-[65%] lg:rounded-[1cqw] lg:py-[0.7cqw] lg:pr-[0.8cqw] lg:pl-[3.2cqw] ${border} ${className}`}>
      <span className={`mb-1 grid size-9 place-items-center rounded-full bg-white shadow-md lg:absolute lg:top-1/2 lg:left-[-3.8cqw] lg:mb-0 lg:size-[6.8cqw] lg:-translate-y-1/2 ${text}`}>
        <Icon className="size-5 lg:size-[3.8cqw]" />
      </span>
      <p className={`text-xs font-bold lg:text-[1.5cqw] lg:leading-tight ${text}`}>{place}</p>
      <p className={`text-2xl leading-tight font-extrabold lg:text-[4cqw] lg:leading-[1.05] ${text}`}>
        {percent} <span className="text-[10px] lg:text-[1.35cqw]">পর্যন্ত</span>
      </p>
      <p className={`rounded-md px-3 text-xs font-bold text-white lg:rounded-[0.5cqw] lg:px-[2cqw] lg:text-[1.3cqw] ${fill}`}>
        ডিসকাউন্ট
      </p>
    </div>
  );
}

const promises: { icon: LucideIcon; label: ReactNode }[] = [
  { icon: UsersRound, label: "বিশ্বস্ত সেবা" },
  { icon: HeartHandshake, label: "নির্ভরযোগ্য সহযোগিতা" },
  { icon: ShieldCheck, label: <>সুরক্ষা হোক<br />সুস্থ থাকবে পরিবার</> },
];

// This banner is centred: on lg the content sits in a centred 1693x929 box.
// Its source photo is 3:2, so hero-bg-4-cover.webp has the empty ceiling trimmed off.
function DiscountSlide() {
  return (
    <div className="relative flex h-full flex-col bg-[#f4f8fd]">
      <Image
        src="/assets/hero/hero-bg-4-cover.webp"
        alt="Surokkha members getting discounts at a hospital reception and a pharmacy"
        fill
        sizes="(min-width: 1280px) 1920px, 180vw"
        className="object-cover object-bottom max-lg:!hidden"
      />
      {/* gives the slide the same height as the others */}
      <div aria-hidden className={`hidden lg:block ${container}`}>
        <div className="aspect-[1693/929]" />
      </div>

      <div className="@container flex flex-1 flex-col lg:absolute lg:inset-y-0 lg:left-1/2 lg:aspect-[1693/929] lg:-translate-x-1/2">
        <div className="flex flex-col items-center px-5 pt-8 text-center lg:absolute lg:inset-x-0 lg:top-[2%] lg:p-0">
          <div className="lg:[zoom:0.85]">
            <Logo />
          </div>
          <h2 className="mt-4 text-2xl leading-snug font-bold text-[#0d4780] sm:text-3xl lg:mt-[0.6cqw] lg:text-[2.4cqw] lg:leading-[1.35]">
            আপনার সুস্থতার পথে
            <br />
            <span className="text-[#1f8a43]">আমরা আছি আপনার সাথে</span>
          </h2>
          <div className="mt-2 flex items-center gap-2 text-[#0d4780] lg:hidden">
            <span className="h-px w-16 bg-current/40 lg:w-[9cqw]" />
            <ShieldCheck className="size-5 lg:size-[2.4cqw]" />
            <span className="h-px w-16 bg-current/40 lg:w-[9cqw]" />
          </div>
        </div>

        <p style={{ left: "16.5%" }} className="absolute top-[22%] hidden items-center gap-[0.6cqw] text-[2.2cqw] leading-none font-extrabold text-[#0d4780] lg:flex">
          <span className="text-[3.8cqw] text-[#1668b8]">✚</span>
          <span>
            HOSPITAL
            <span className="mt-[0.3cqw] block text-center text-[0.85cqw] tracking-widest">RECEPTION</span>
          </span>
        </p>
        <p className="absolute top-[2.5%] left-[78%] hidden -rotate-6 items-center gap-[0.5cqw] rounded-[0.4cqw] bg-white/90 px-[0.8cqw] py-[0.4cqw] text-[1.6cqw] font-extrabold text-[#1f8a43] lg:flex">
          <span className="text-[2.1cqw] leading-none">✚</span>
          PHARMACY
        </p>

        <div className="relative mt-auto aspect-[5/4] w-full sm:aspect-[3/2] lg:hidden">
          <Image
            src="/assets/hero/hero-bg-4-mobile.webp"
            alt="Surokkha members getting discounts at a hospital reception and a pharmacy"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-[#f4f8fd] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[12%] bg-linear-to-t from-[#094583] to-transparent" />
        </div>

        <div className="relative grid grid-cols-2 gap-3 bg-[#094583] px-4 pt-1 text-center lg:static lg:contents">
          <DiscountCard icon={Hospital} place="হাসপাতালে" percent="40%" color="blue" className="lg:left-[12.5%] lg:w-[21%]" />
          <DiscountCard icon={Pill} place="ফার্মেসিতে" percent="10%" color="green" className="lg:left-[66%] lg:w-[21%]" />
        </div>

        <Image
          src="/assets/shurokkha-logo-1.png"
          alt=""
          width={220}
          height={220}
          className="absolute top-[67%] left-1/2 hidden size-[10cqw] -translate-x-1/2 drop-shadow-[0_0_1cqw_white] lg:block"
        />

        <ul className="flex items-center justify-center divide-x divide-white/30 bg-[#094583] px-2 pt-4 pb-10 text-[11px] font-semibold text-white sm:text-sm lg:absolute lg:inset-x-0 lg:top-[85.5%] lg:bg-transparent lg:p-0 lg:text-[1.35cqw]">
          {promises.map(({ icon: Icon, label }, index) => (
            <li key={index} className="flex flex-col items-center gap-1 px-2 text-center last:flex-row last:gap-1.5 sm:px-3 lg:gap-[0.3cqw] lg:px-[3.5cqw] lg:leading-snug lg:last:gap-[1cqw] lg:last:text-left">
              <Icon className="size-6 shrink-0 lg:size-[3.6cqw]" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Below lg the hero is the plain image slider; lg and up uses the HTML slides.
const slides = [
  { Slide: DoctorSlide, mobileImage: "/assets/hero/hero1.jpeg" },
  { Slide: PregnancySlide, mobileImage: "/assets/hero/hero2.jpeg" },
  { Slide: ServiceSlide, mobileImage: "/assets/hero/hero3.jpeg" },
  { Slide: DiscountSlide, mobileImage: "/assets/hero/hero4.jpeg" },
];

export default function HeroSection() {
  return (
    <section className={`${bangla.variable} relative font-[family-name:var(--font-sans),var(--font-hero-bn)]`}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="lg:[--swiper-navigation-color:#0d4780] lg:[--swiper-navigation-size:28px] lg:[--swiper-pagination-bullet-inactive-color:#fff] lg:[--swiper-pagination-bullet-inactive-opacity:0.5] lg:[--swiper-pagination-color:#fff] lg:max-[1359px]:[&_.swiper-button-next]:!hidden lg:max-[1359px]:[&_.swiper-button-prev]:!hidden"
      >
        {slides.map(({ Slide, mobileImage }, index) => (
          <SwiperSlide key={index} className="!h-auto">
            <div className="relative aspect-video w-full sm:aspect-16/5 lg:hidden">
              <Image src={mobileImage} alt="" fill />
              <div className="absolute inset-0 bg-black/25" />
            </div>
            <div className="hidden h-full lg:block">
              <Slide />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
