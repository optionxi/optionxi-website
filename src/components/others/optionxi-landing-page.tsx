'use client'

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import {
  ArrowRight, Shield, BarChart3, Bell, Trophy, LineChart,
  Star, CheckCircle2, Github, ChevronRight, Users,
  GraduationCap, Lock, Sparkles,
  BrainCircuit,
  MessageCircle,
  ChevronLeft
} from "lucide-react";
import StockPicksSection from "@/components/web_portfolio/web_portfolio_optionxi";
import FeatureSection from "@/components/feature-section/feature_section";
import HeroFeature from "@/components/hero-section/hero_section";
import OptionChainFeature from "@/components/feature-list/ft-optionchain";
import BreakoutAlerts from "@/components/feature-list/ft-berakout-alert";
import AlgoBuilder from "@/components/feature-list/ft-algo-builder";
import StrategyBuilder from "@/components/feature-list/ft-statergy-builder";
import HowItWorksSection from "@/components/how-it-works/how-it-works-section";
import PricingSection from "@/components/pricing/pricing-section";

/* ------------------------------------------------------------------ */
/*  Data pulled from the live Play Store listing + subscription CSV    */
/* ------------------------------------------------------------------ */

const APP_ICON = {
  light: "/assets/images/logo_xi.png",
  dark: "/assets/images/logo_xi.png", // swap when you have a dark-mode icon
};

// Small helper so every image call site doesn't need its own ternary
function useThemedSrc() {
  const { resolvedTheme } = useTheme();
  return (item: { src: string; darkSrc?: string | null }) =>
    resolvedTheme === "dark" && item.darkSrc ? item.darkSrc : item.src;
}

const STEPS = [
  { n: "01", title: "Screen the market", body: "Run a screener or check the day's top gainers and losers to find stocks worth watching." },
  { n: "02", title: "Practice risk-free", body: "Place virtual trades using live prices during market hours — build discipline before you risk a rupee." },
  { n: "03", title: "Go live when ready", body: "Link your broker account and move from paper trading to the real thing, in the same app." },
];

const PLANS = [
  {
    key: "free",
    name: "Free",
    tagline: "For new traders",
    price: 0,
    popular: false,
    features: ["Virtual Trading","Basic stock screening", "Limited alerts"],
  },
  {
    key: "pro",
    name: "Pro",
    tagline: "For active, hands-on traders",
    price: 800,
    popular: true,
    features: ["Everything in Basic", "Stock pick alerts", "Up to 50 stock screeners"],
  },
  {
    key: "max",
    name: "Max",
    tagline: "The full research & automation suite",
    price: 1500,
    popular: false,
    features: ["Everything in Pro", "3 custom algo deployments", "Alerts on WhatsApp"],
  },
];

const REVIEWS = 
[
  {
    "name": "Sethupathi",
    "avatar": "https://play-lh.googleusercontent.com/a/ACg8ocJsNFgza0Kk0j5touYiUrmaxvb9bBS2v7rm0A0fLDtbmslWRA=mo",
    "text": "excellent app for traders",
    "rating": 5,
    "date": "July 16, 2026",
    "reviewId": "aa194927-bd76-47e7-b736-09f3b022c6d3",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=aa194927-bd76-47e7-b736-09f3b022c6d3&showAllReviews=true"
  },
  {
    "name": "Ansh Kumar",
    "avatar": "https://play-lh.googleusercontent.com/a/ACg8ocKlgQ6G9gVe7V1bYeJRdh9lCgHEE6Tq1tI6yd0BzY_-pZEMhw=mo",
    "text": "this is the best app I have seen in my life",
    "rating": 5,
    "date": "June 08, 2026",
    "reviewId": "d9a0facc-87a6-4823-a074-74aee19f95c0",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=d9a0facc-87a6-4823-a074-74aee19f95c0&showAllReviews=true"
  },
  {
    "name": "satyanarayana satyanarayana",
    "avatar": "https://play-lh.googleusercontent.com/a-/ALV-UjXLQKRuQBQf8OtXdOOiAVVM1OuAUJP6o02vHHUfNpQJWg8ZW7Ip",
    "text": "Thank you for your support! 😊 If you are satisfied with our service, please give us a 5-star rating and share your valuable feedback. Your encouragement helps us improve and serve you better.",
    "rating": 5,
    "date": "May 19, 2026",
    "reviewId": "d49e356e-24b5-4f57-9f3c-268baa6b7f33",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=d49e356e-24b5-4f57-9f3c-268baa6b7f33&showAllReviews=true"
  },
  {
    "name": "Suvajit Mondal",
    "avatar": "https://play-lh.googleusercontent.com/a-/ALV-UjVaIAXis2cnpWL0IhaQ9SWPn2vA6eFjk_NTp6U6GwLXOVAZq3-X",
    "text": "Can we do stocks option trade in this application?",
    "rating": 5,
    "date": "April 24, 2026",
    "reviewId": "c9c50fe0-980b-4876-91d2-708186febda6",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=c9c50fe0-980b-4876-91d2-708186febda6&showAllReviews=true"
  },
  {
    "name": "Geetasri Anjaneyulu Gundapu",
    "avatar": "https://play-lh.googleusercontent.com/a/ACg8ocKu67YsPy_NRDSSEbph_bKh4WV2FJvmD8Qid9Qi_qSiJd_u29k=mo",
    "text": "a genuine review , it the one of the best app for beginners I loved a lot from it but becarefull there are some price variations in reality,so good luck.",
    "rating": 5,
    "date": "April 21, 2026",
    "reviewId": "c4166dbd-66ce-4ec7-87d5-0c0243692c08",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=c4166dbd-66ce-4ec7-87d5-0c0243692c08&showAllReviews=true"
  },
  {
    "name": "Ravindra Golhar",
    "avatar": "https://play-lh.googleusercontent.com/a/ACg8ocJvcztT-vi9K4jFu4OB52AdaMkITyQ2FSU9zH3gEOU6Pns_vA=mo",
    "text": "very good app...live market data provided by app very helpfull for option trader",
    "rating": 5,
    "date": "March 21, 2026",
    "reviewId": "e68f0e4a-2a91-4727-b367-fa74d7952249",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=e68f0e4a-2a91-4727-b367-fa74d7952249&showAllReviews=true"
  },
  {
    "name": "Soni Ashish",
    "avatar": "https://play-lh.googleusercontent.com/a-/ALV-UjVPPAz51owQnk6txzuWHK-LPF6jyGSHEb3IoBCGyMMjd26QuaEf",
    "text": "yah application bahut acchi hai ismein Data dekhne mein bahut help milati hai",
    "rating": 5,
    "date": "March 13, 2026",
    "reviewId": "70fc8bf4-0f0d-4f52-8099-541392736eec",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=70fc8bf4-0f0d-4f52-8099-541392736eec&showAllReviews=true"
  },
  {
    "name": "Rahul Sivaraman",
    "avatar": "https://play-lh.googleusercontent.com/a/ACg8ocK6LLAg8EJsylhC_8F3DBLcgQuc1n0CNVLgPSUxvrHWgV9-2w=mo",
    "text": "this is a great app with loaded with most required features . Thanks for developers",
    "rating": 5,
    "date": "March 11, 2026",
    "reviewId": "20984376-a9c8-460e-aaed-eb3d2965ed89",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=20984376-a9c8-460e-aaed-eb3d2965ed89&showAllReviews=true"
  },
  {
    "name": "Ramesh Mistry lugel Crcc klm",
    "avatar": "https://play-lh.googleusercontent.com/a-/ALV-UjXEFEZ2by13ES8AquHo4Hudd7xAJJZtREoPRN3W_bQm_dO-tHXq",
    "text": "It is good and accurate signal provide👍",
    "rating": 5,
    "date": "January 21, 2026",
    "reviewId": "8de20ed9-6b43-4756-958a-aef875d8b811",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=8de20ed9-6b43-4756-958a-aef875d8b811&showAllReviews=true"
  },
  {
    "name": "Christhejus : Business Account",
    "avatar": "https://play-lh.googleusercontent.com/a-/ALV-UjVJ2iYDVUHU8mVd-wKEhs7w2_aGj0j_JwVHd30LP2lLy_LeilaJ",
    "text": "Its pretty good for beginners who are looking for market sentiment analysis, great customer support",
    "rating": 5,
    "date": "January 19, 2026",
    "reviewId": "25cc9f54-358f-4749-b0fb-1252cbce090f",
    "link": "https://play.google.com/store/apps/details?id=com.optionxi.app&reviewId=25cc9f54-358f-4749-b0fb-1252cbce090f&showAllReviews=true"
  }
];

function avatarColor(name: string) {
  const palette = ["bg-emerald-500", "bg-teal-500", "bg-amber-500", "bg-violet-500", "bg-sky-500", "bg-rose-500"];
  const idx = name.charCodeAt(0) % palette.length;
  return palette[idx];
}
function ReviewCard({ r, t }: { r: (typeof REVIEWS)[number]; t: any }) {
  const CardWrapper = r.link ? "a" : "div";
  const wrapperProps = r.link
    ? { href: r.link, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <CardWrapper
      {...wrapperProps}
      className={`group relative w-[320px] shrink-0 rounded-2xl border ${t.border} ${t.card} p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 block`}
    >
      {/* glow border on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          padding: 1,
          background: "linear-gradient(135deg, rgba(16,185,129,0.6), rgba(16,185,129,0) 60%)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="flex items-center gap-3 mb-4">
        {r.avatar ? (
         <img
            src={r.avatar.replace(/=mo$/, "") + "=s80"}
            alt="" width={40} height={40} loading="lazy" decoding="async"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full shrink-0 object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling?.classList.remove("hidden");
            }}
          />
        ) : null}
        <div
          className={`w-10 h-10 rounded-full ${avatarColor(r.name)} flex items-center justify-center text-white font-semibold text-sm shrink-0 ${r.avatar ? "hidden" : ""}`}
        >
          {r.name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-sm leading-tight">{r.name}</p>
          <p className={`text-xs ${t.sub}`}>{r.date}</p>
        </div>
        <div className="ml-auto flex text-amber-400">
          {[...Array(r.rating)].map((_, j) => (
            <Star key={j} size={12} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
      </div>
      <p className={`text-sm leading-relaxed ${t.sub}`}>"{r.text}"</p>
    </CardWrapper>
  );
}


/* ------------------------------------------------------------------ */

export default function OptionXiLanding() {

  const [activeFeature, setActiveFeature] = useState(0);
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = featureRefs.current.map((el, i) => {
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveFeature(i); },
        { rootMargin: "-35% 0px -35% 0px", threshold: 0 }
      );
      observer.observe(el);
      return observer;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isAnnual, setIsAnnual] = useState(false);
  const getSrc = useThemedSrc();

  useEffect(() => setMounted(true), []);
  const [launchingPlanKey, setLaunchingPlanKey] = useState<string | null>(null);

  async function handleChoosePlan(plan: (typeof PLANS)[number]) {
    setLaunchingPlanKey(plan.key);
    try {
      // 1) Open a prefilled support email
      const subject = `Subscribe to ${plan.name} plan`;
      const body = `Hi OptionXi, I'd like to subscribe to the ${plan.name} plan (₹${plan.price}/month).`;
      window.open(
        `mailto:support@optionxi.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } catch (err) {
      console.error("Could not start checkout:", err);
    } finally {
      setLaunchingPlanKey(null);
    }
  }
    

  // Avoid a flash of the wrong theme before next-themes has resolved on the client
  const dark = mounted && resolvedTheme === "dark";

  const t = dark
    ? {
        bg: "bg-slate-950", bgAlt: "bg-slate-900", card: "bg-slate-900",
        text: "text-slate-50", sub: "text-slate-400", border: "border-slate-800",
        headerBg: "bg-slate-950/80", navHover: "hover:text-emerald-400",
        inputBg: "bg-slate-800",
      }
    : {
        bg: "bg-white", bgAlt: "bg-slate-50", card: "bg-white",
        text: "text-slate-900", sub: "text-slate-500", border: "border-slate-200",
        headerBg: "bg-white/80", navHover: "hover:text-emerald-700",
        inputBg: "bg-slate-100",
      };

  return (
    <div className={`${t.bg} ${t.text} min-h-screen transition-colors duration-300`}>
      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .marquee-track { animation: marquee 28s linear infinite; }
        .marquee-wrap:hover .marquee-track { animation-play-state: paused; }
      `}</style>

      {/* ---------------- Hero ---------------- */}
      <HeroFeature/>
      
       {/* ---------------- Features (pinned, crossfading stage) ---------------- */}
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_900px]">
        <FeatureSection />
      </div>

      {/* ---------------- Stock Picks Portfolio ---------------- */}
      <StockPicksSection/>

      {/* ---------------- Feature List ---------------- */}
      <OptionChainFeature/>
      <BreakoutAlerts/>
      <AlgoBuilder/>
      <StrategyBuilder/>

      {/* ---------------- How it works ---------------- */}
      <HowItWorksSection/>

      {/* ---------------- Pricing ---------------- */}
      <PricingSection/>

      {/* ---------------- Reviews ---------------- */}
      <section id="reviews" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <span className="text-emerald-600 text-sm font-semibold uppercase tracking-wide">Reviews</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 tracking-tight">What traders are saying</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex text-amber-400">
              {[...Array(4)].map((_, i) => <Star key={i} size={18} fill="currentColor" strokeWidth={0} />)}
              <Star size={18} fill="currentColor" strokeWidth={0} className="opacity-40" />
            </div>
            <span className="font-bold text-lg">4.2</span>
            <span className={t.sub}>· 56 reviews</span>
          </div>
        </div>

        {/* Row 1 — scrolls left */}
        <div className="marquee-wrap relative mb-6" style={{ maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
          <div className="marquee-track flex gap-6 w-max">
            {[...REVIEWS, ...REVIEWS].map((r, i) => <ReviewCard key={`row1-${i}`} r={r} t={t} />)}
          </div>
        </div>

        {/* Row 2 — scrolls right (reverse direction) */}
        <div className="marquee-wrap relative" style={{ maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
          <div className="marquee-track flex gap-6 w-max" style={{ animationDirection: "reverse", animationDuration: "34s" }}>
            {[...REVIEWS.slice().reverse(), ...REVIEWS.slice().reverse()].map((r, i) => (
              <ReviewCard key={`row2-${i}`} r={r} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
     {/* <FinalCta
        dark={dark}
        t={t}
        iconSrc={getSrc(
          APP_ICON.light === APP_ICON.dark
            ? { src: APP_ICON.light }
            : { src: APP_ICON.light, darkSrc: APP_ICON.dark }
        )}
      /> */}
      <AppShowcaseSection dark={dark} t={t} />
    </div>
  );
}
import XiFoxMascot from "@/components/others/optionxi-mascot";
import { useWhatsAppSignup, WhatsAppButton, WhatsAppStatus } from "@/components/hero-section/whatsapp-signup";

type Theme = { sub: string; border: string; text: string };

interface Props {
  dark: boolean;
  t: Theme;
  onGoogleSignIn?: () => void;
  whatsappEndpoint?: string;
}

// Files in public/screenshots (names are case-sensitive once deployed)
const SHOTS = [
  ["Home_Screen", "Home"],
  ["Screener_Pro", "Screener Pro"],
  ["AI_Nifty", "AI Nifty"],
  ["Option_Chain", "Option chain"],
  ["Stock_Alert", "Stock alerts"],
  ["Practice_Trading", "Practice trading"],
  ["LeaderBoard", "Leaderboard"],
  ["Journals", "Journals"],
].map(([file, label]) => ({ src: `/assets/screenshots/${file}.png`, label }));

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative">
      {/* side buttons */}
      <span className="absolute -left-[3px] top-[18%] h-8 w-[3px] rounded-l bg-slate-500" />
      <span className="absolute -left-[3px] top-[27%] h-12 w-[3px] rounded-l bg-slate-500" />
      <span className="absolute -right-[3px] top-[23%] h-16 w-[3px] rounded-r bg-slate-500" />
      {/* metal rim, then black bezel, then screen */}
      <div className="rounded-[2.6rem] bg-gradient-to-b from-slate-400 via-slate-600 to-slate-500 p-[2px] shadow-2xl shadow-slate-900/30">
        <div className="rounded-[2.5rem] bg-black px-[7px] pb-[7px] pt-[18px] relative">
          <span className="absolute left-1/2 top-[7px] h-[4px] w-14 -translate-x-1/2 rounded-full bg-slate-700" />
          <img src={src} alt={alt} loading="lazy" className="block w-full h-auto rounded-[2rem]" />
        </div>
      </div>
    </div>
  );
}

function GoogleLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

export  function AppShowcaseSection({
  dark, t, onGoogleSignIn, whatsappEndpoint = "/api/whatsapp-signup",
}: Props) {
  const [active, setActive] = useState(0);
  const wa = useWhatsAppSignup("landing-cta", whatsappEndpoint);
  const wrap = (i: number) => (i + SHOTS.length) % SHOTS.length;

  const handleGoogle = () => {
    if (onGoogleSignIn) return onGoogleSignIn();
    window.open("https://app.optionxi.com/login?provider=google", "_blank", "noreferrer");
  };

  const surface = dark ? "border-slate-700 bg-slate-900/70 text-slate-100" : "border-slate-200 bg-white text-slate-800";
  const arrow = `rounded-full border p-2 ${surface} hover:border-emerald-500`;

  return (
    <section id="download" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div
        className="rounded-3xl border border-emerald-500/20 px-5 py-10 sm:p-12 grid lg:grid-cols-2 gap-12 items-center overflow-hidden"
        style={{
          background: dark
            ? "linear-gradient(135deg, rgba(16,185,129,0.14), rgba(15,23,42,0.4))"
            : "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(248,250,252,1))",
        }}
      >
        <div className="min-w-0 text-center lg:text-left">
          <div className="flex justify-center lg:justify-start mb-3">
            <XiFoxMascot size={110} />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Start trading smarter, <span className="text-emerald-600">today</span>
          </h2>
          <p className={`${t.sub} text-base sm:text-lg mb-7`}>
            Free to download. No real money at risk until you&apos;re ready. Open source, always.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
            <a href="https://play.google.com/store/apps/details?id=com.optionxi.app" target="_blank" rel="noreferrer">
              <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" alt="Get it on Google Play" className="h-16 w-auto" />
            </a>
            <button type="button" onClick={handleGoogle}
              className={`inline-flex items-center justify-center gap-3 rounded-xl border px-5 py-3 font-semibold ${surface} hover:border-emerald-500`}>
              <GoogleLogo /> Continue with Google
            </button>
          </div>

          <div className={`mt-6 rounded-2xl border p-5 text-left ${surface}`}>
            {wa.showStatus ? (
              <WhatsAppStatus wa={wa} t={t} />
            ) : (
              <>
                <h3 className="flex items-center gap-2 font-semibold mb-1">
                  <MessageCircle size={18} className="text-emerald-500 shrink-0" />
                  Try trade alerts on WhatsApp, free for 7 days
                </h3>
                <p className={`${t.sub} text-sm mb-3`}>Live breakout alerts straight to your chat. No card, no spam, stop anytime.</p>
                <WhatsAppButton wa={wa} className="w-full sm:w-auto rounded-lg px-5 py-3 text-sm" />
                <p className={`mt-3 text-xs ${t.sub}`}>
                  By sending the message you agree to receive WhatsApp messages from OptionXi. Educational content only, not investment advice.
                </p>
                {wa.status === "error" && <p className="text-red-500 text-xs mt-2" role="alert">{wa.error}</p>}
              </>
            )}
          </div>

          <a href="https://app.optionxi.com" target="_blank" rel="noreferrer"
            className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${t.text} hover:text-emerald-500`}>
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Open web terminal <ChevronRight size={14} />
          </a>
        </div>

        <div className="min-w-0">
          <div className="flex items-center justify-center">
            {[-1, 0, 1].map((o) => {
              const shot = SHOTS[wrap(active + o)];
              return o === 0 ? (
                <div key={o} className="relative z-10 w-60 sm:w-64 shrink-0">
                  <Phone src={shot.src} alt={`OptionXi ${shot.label} screen`} />
                </div>
              ) : (
                <button key={o} type="button" onClick={() => setActive(wrap(active + o))}
                  aria-label={`Show ${shot.label}`}
                  className={`hidden sm:block w-48 shrink-0 scale-90 ${o < 0 ? "-mr-20" : "-ml-20"} brightness-75 hover:brightness-100 transition`}>
                  <Phone src={shot.src} alt="" />
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button type="button" aria-label="Previous screen" onClick={() => setActive(wrap(active - 1))} className={arrow}>
              <ChevronLeft size={18} />
            </button>
            <p className="w-36 text-center font-semibold" aria-live="polite">{SHOTS[active].label}</p>
            <button type="button" aria-label="Next screen" onClick={() => setActive(wrap(active + 1))} className={arrow}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className={`lg:col-span-2 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm ${t.sub}`}>
          {([[Shield, "Open source & auditable"], [GraduationCap, "Built for learning"], [Lock, "No card needed to start"]] as const).map(([Icon, text]) => (
            <span key={text} className="flex items-center gap-2"><Icon size={15} className="text-emerald-500" /> {text}</span>
          ))}
        </div>
      </div>
    </section>
  );
}