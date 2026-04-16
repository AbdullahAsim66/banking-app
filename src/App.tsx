/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Home, 
  ArrowLeftRight, 
  CreditCard, 
  BarChart3, 
  User, 
  Bell, 
  Eye, 
  Zap, 
  Wallet, 
  TrendingUp, 
  Lock, 
  Fingerprint, 
  Contact, 
  ShieldCheck, 
  Plus, 
  Sparkles, 
  Utensils, 
  Receipt, 
  ShoppingBag,
  ArrowRight,
  Smartphone,
  ChevronLeft,
  Search,
  CheckCircle2,
  MoreVertical,
  Star,
  Send,
  QrCode
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Types & Constants ---

enum Screen {
  Splash = "splash",
  Onboarding = "onboarding",
  Login = "login",
  Dashboard = "dashboard",
  Transfer = "transfer",
  Analytics = "analytics"
}

const TRANSITION = { duration: 0.5, ease: [0.22, 1, 0.36, 1] };

const IMAGES = {
  profile1: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSebavtezTAORKmFc5mcg7voV34U0UAlE99Zlj2qw9huBt1f90Hn0BTaEv2jD6wPBBadqdRTohR6ch0vgvuGGre0XdyhK880_INtXzZ-X4BVAp29Mb-EmlagWdKq863nJPkz3zcfTCaVDA7KP61vO9CBkHCZr3OuWIbv9YvOIdr40MZvUazsYwdhaPuRo-yMs5h4WHrzOZj9zHpb2TO8qtb0jZIqJuQZd9JPer1PipJoAU55eGqUwX-GgLw8VAL61_qLoBmvl_AA",
  profile2: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiVKNjb7wMsoUlvUHRRdoEukmqEKFE2-LMvHFuf0W4XuPZZp9Ps4XS0qmK39iUWLvzlBBbxnFcHgQieN28XPHB3o-DcMt0VuHsuOHhQ1LgSOZRh1ASh3mDMtm_lbcjtIrjtjSWjI5pb98r0DUZL0HKIpWnE7UajcMLWaT7FulemXwFrnQ3x85FdAg5WklZQ0127xOftErSgc-UYxRdMuWw3qBMjlP55haVfRb_XO_KZHqFwG9tE6SVIwTHepTJjh3vD3NhRB75Ug",
  lifestyle: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9LgnjlwXo3SS9UTRa1JCa3UtSItqnF55IIRovm5kKmOfZDz59-YaCY5Z4-adXrdH777yaXhWxKyWlJwgFd6ouOQ_trmpdvgU33EA9MYTe4Z6P3sq0YepNkDgWIaRAihVAkUK3-j4e4HulBVUv59PEffxI8y0NNfpm3asUZ1aaD_xS9CKqMuaq1wYGt8pzVk9_hIDxP4uld7T-hyBkfmZ04Z4ORZwjqWS_7aQyH65HKT6Z3trhwsHj9h_jEBRCblSszZjozcOCog",
  contact1: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLwg7gM8GHGFISmMDNNy8rAxrBswUAOUxsLpz65_5CTT3TZ3BdmRxox2k3O3N_GqakeqJm5FfjVGITR4B2uj__7yJuWJsDiiM9mz5FWKvPn9Ut2UUa3AFZ4wwOAaWlOq1LNyOte1OCW-dqyLu3KCNgwVE7rt65dTsvC-34csspN9LToAXHKbp_YeFzcAcFY8AQXnFRxQ4GM4BqfnKVHTNzBZ0JhQ1_ChyYIhmiqT4WP6ry4BEHBCG0tOLq5Vxz-F5Ul-PkJkqvVA",
  contact2: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOTC3Nd-Uw1aJrZ52pnX_JM1QAlOuDBLTQSlf5hU3ncq_ObtkwNoFDuqXQiCigW7NvavwcdPYc4ENuXGqJi9AXyRYNq4jEioZZOyLFFKWKBVqcFpxO6E3ZTGSfGqsbqvzxWTBpkHwruc1vBOBHGUbGEijCaPvrPpu9k5o_18FrPkJMTJlfqojGHlpNkDM2pjvgL9yIRFEAJnxv4GsTdTanBLFPVSwnDC1af4dgJt7IiRbWJNk8sCRvspuNFFxPJkyxeWJGmvR_hQ",
  contact3: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdNOdlyzmwdgAKZ-Hxu8mIySWXHtgf2JM-1JcgYWYg-cNz2HAqj-8Qs-PuCE2KIffImNE7lIju36j51KN7rDW5KoEDhNNTZUlyPG7Nmr1atPnh8Y9Fi4Oymf0Uy7sa9y16FLd9cA2hgrCSUFKVgRt_GNIsZUw8M0p3k4wn4OG5yQI3ci5Vv4z_DKu2LAk0BsvLoWdTqKLqt85xyGCqto1_jzZ4Ge8PCnHgWU31eWVJUqgH-savw3oH9J8LsP3j0kflp9gUkHoANQ",
  contact4: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMibRNSgjihCBteiZFHZWntIOfufercsiOQBGoaynNtF19pabiQ-Fbv5W0TKBEzBOp5plH223U4fl_lZQVE1D0nqigOfk_Wn2nI10Lag937l1gIU8PwqLyLQlNwGXqAe90p2w2yfizbDWHgvh0uhKlB2rKgGt-KXzlyvBgDFWkfpKCbl941tB8R5ojDHXEYfEjy_iYe2QgnDYtzI5cfpf__ZuRhqOmCvoe1vUwDlDmr_2w9_izma-lzRZkgt8SRY97oG_qJXg57g",
  contact5: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjK4YrGBBlymi6TD1QFZP9hsQsQWwKI3n1I4dJJw9aT--Gqs56cVzzGWhcKOcUwJ7DuvAA3mdn6ThL5-NULrLbU7VhgR2JKJJ9ESe0TcJ5p-EaKrKGGUsMTS8qW31V20boG1rcQHTwZJi0RmX8axvzAx2mDvM3CQb0cRFcLs4gef__g3NmqLLNp35WQCRr9o_ZnURJZ-tk2HScMwsb5CXra5nz_Nm8qOeE-V7MYNMtjR3qL4_ba6jg47ciZmbzg_U1kBo2Zt6C6w"
};

// --- Custom Components ---

const GlassCard = ({ children, className = "" }: { children: React.ReactNode; className?: string; key?: any }) => (
  <div className={`glass-card rounded-2xl ${className}`}>
    <div className="glass-card-overlay" />
    <div className="relative z-10">{children}</div>
  </div>
);

const IconButton = ({ icon: Icon, active, onClick, label }: { icon: any; active?: boolean; onClick?: () => void; label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center transition-all duration-300 ${active ? "bg-tertiary-fixed text-on-tertiary-fixed rounded-full px-5 py-2 scale-90" : "text-on-surface/50 hover:text-primary scale-90 opacity-70"}`}
  >
    <Icon className="w-6 h-6 mb-1" strokeWidth={active ? 2.5 : 2} />
    <span className="text-[10px] font-medium font-body">{label}</span>
  </button>
);

const BottomNav = ({ currentScreen, setScreen }: { currentScreen: Screen; setScreen: (s: Screen) => void }) => (
  <nav className="fixed bottom-0 w-full z-50 rounded-t-[2rem] bg-[#0c0e17]/80 backdrop-blur-xl border-t border-outline-variant/20 shadow-[0_-8px_40px_-10px_rgba(240,240,253,0.04)]">
    <div className="flex justify-around items-center w-full px-4 pb-6 pt-3">
      <IconButton icon={Home} label="Home" active={currentScreen === Screen.Dashboard} onClick={() => setScreen(Screen.Dashboard)} />
      <IconButton icon={ArrowLeftRight} label="Transfer" active={currentScreen === Screen.Transfer} onClick={() => setScreen(Screen.Transfer)} />
      <IconButton icon={CreditCard} label="Payments" active={false} />
      <IconButton icon={BarChart3} label="Analytics" active={currentScreen === Screen.Analytics} onClick={() => setScreen(Screen.Analytics)} />
      <IconButton icon={User} label="Profile" active={false} />
    </div>
  </nav>
);

const TopBar = ({ title, showBack, onBack, rightIcon: RightIcon }: { title?: string; showBack?: boolean; onBack?: () => void; rightIcon?: any }) => (
  <header className="fixed top-0 w-full z-50 bg-[#0c0e17] bg-gradient-to-b from-[#4963ff1a] to-transparent">
    <div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-xl mx-auto">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button onClick={onBack} className="p-2 hover:bg-on-surface/5 rounded-full transition-all">
            <ChevronLeft className="w-6 h-6 text-tertiary-fixed" />
          </button>
        ) : (
          <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden shadow-lg shadow-primary/20">
            <img src={IMAGES.profile1} alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        )}
        <span className="text-tertiary-fixed font-headline font-bold tracking-tighter text-xl">
          {title || "The Fluid Ledger"}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-on-surface/5 transition-all text-primary">
          <Bell className="w-6 h-6" />
        </button>
        {RightIcon && (
          <button className="p-2 rounded-full hover:bg-on-surface/5 transition-all text-primary">
            <RightIcon className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  </header>
);

// --- Screen Components ---

const SplashScreen = ({ onComplete }: { onComplete: () => void; key?: any }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-surface flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c0e17] via-[#1a1c3d] to-[#25006b] opacity-90" />
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary-dim/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-primary-dim/10 blur-[150px] rounded-full" />
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center gap-8"
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-tertiary-fixed/20 blur-2xl animate-pulse" />
          <div className="relative w-28 h-28 bg-surface-container-highest border border-outline-variant/30 rounded-[2.5rem] flex items-center justify-center backdrop-blur-xl shadow-2xl">
            <Zap className="w-14 h-14 text-tertiary-fixed" strokeWidth={2.5} />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full border-4 border-surface shadow-lg" />
          <div className="absolute -bottom-1 -left-4 w-6 h-6 bg-secondary rounded-full border-[3px] border-surface shadow-md" />
        </div>
        
        <div className="text-center">
          <h1 className="font-headline font-extrabold text-5xl tracking-tighter text-on-background">
            The Fluid <span className="text-tertiary-fixed">Ledger</span>
          </h1>
          <p className="font-body text-on-surface-variant/80 tracking-[0.4em] text-[10px] font-bold uppercase mt-2">
            Precision Banking
          </p>
        </div>
      </motion.div>

      <div className="absolute bottom-16 flex flex-col items-center gap-6">
        <div className="w-48 h-1 bg-surface-container-high rounded-full overflow-hidden">
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="w-full h-full bg-gradient-to-r from-primary to-tertiary-fixed"
          />
        </div>
        <div className="flex items-center gap-3 px-6 py-2.5 rounded-full bg-surface-container-low/40 border border-outline-variant/10 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-tertiary-fixed" fill="currentColor" />
          <span className="font-body text-on-surface-variant font-bold text-[10px] tracking-widest uppercase">Powered by AI</span>
        </div>
      </div>
    </motion.div>
  );
};

const OnboardingScreen = ({ onNext }: { onNext: () => void; key?: any }) => {
  return (
    <motion.div 
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={TRANSITION}
      className="min-h-screen bg-surface px-6 pt-24 pb-12 flex flex-col items-center"
    >
      <TopBar title="The Fluid Ledger" />
      
      <div className="flex-grow flex flex-col items-center justify-center w-full max-w-md">
        <div className="relative mb-12 flex flex-col items-center">
          <div className="absolute w-64 h-64 bg-primary-dim/10 blur-[100px] rounded-full" />
          
          <div className="relative flex items-center justify-center mb-10">
            <div className="absolute w-40 h-40 bg-secondary-container/20 backdrop-blur-[30px] rounded-full" />
            <div className="relative w-28 h-28 bg-surface-container-highest rounded-full flex items-center justify-center border border-outline-variant/20 shadow-xl">
              <Fingerprint className="w-14 h-14 text-tertiary-fixed" strokeWidth={1.5} />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 w-full px-4">
            <GlassCard className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                <Contact className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-primary tracking-widest uppercase">CNIC</p>
                <p className="text-xs font-semibold">Verified</p>
              </div>
            </GlassCard>
            <GlassCard className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-secondary tracking-widest uppercase">ENCRYPTED</p>
                <p className="text-xs font-semibold">256-bit AES</p>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="text-center mb-10 space-y-4">
          <h2 className="font-headline font-extrabold text-4xl tracking-tight leading-tight">
            Secure Banking <br/>
            <span className="text-primary">for Everyone.</span>
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-[280px] mx-auto font-medium">
            Next-gen security protocols with instant CNIC & biometric verification.
          </p>
        </div>

        <div className="flex gap-2 mb-10">
          <div className="h-1.5 w-8 rounded-full bg-tertiary-fixed shadow-[0_0_8px_rgba(202,253,0,0.5)]" />
          <div className="h-1.5 w-1.5 rounded-full bg-on-surface/10" />
          <div className="h-1.5 w-1.5 rounded-full bg-on-surface/10" />
        </div>

        <button 
          onClick={onNext}
          className="w-full max-w-sm bg-tertiary-fixed text-on-tertiary-fixed font-headline font-bold py-4 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-tertiary-fixed/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Next <ArrowRight className="w-5 h-5" />
        </button>
        
        <p className="mt-4 text-[10px] text-on-surface-variant font-bold tracking-[0.2em] uppercase">
          Trusted by 500k+ Pakistanis
        </p>
      </div>
    </motion.div>
  );
};

const LoginScreen = ({ onLogin }: { onLogin: () => void; key?: any }) => {
  return (
    <motion.div 
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={TRANSITION}
      className="min-h-screen bg-surface px-6 pt-24 pb-12 flex flex-col items-center"
    >
      <div className="w-full max-w-md flex flex-col h-full">
        <header className="text-center mb-10">
          <h1 className="text-tertiary-fixed font-headline font-extrabold text-4xl tracking-tighter mb-2">The Fluid Ledger</h1>
          <p className="text-on-surface-variant text-sm font-semibold tracking-wide uppercase opacity-70">Global Finance for the Modern Nomad</p>
        </header>

        <GlassCard className="p-8 mb-8">
          <div className="flex gap-8 mb-8 border-b border-outline-variant/20">
            <button className="pb-3 text-sm font-bold text-tertiary-fixed border-b-2 border-tertiary-fixed">Login</button>
            <button className="pb-3 text-sm font-bold text-on-surface/40 hover:text-on-surface">Sign up</button>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/70 px-1">Mobile Number</label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-on-surface/40 font-bold text-sm">+92</span>
                <input 
                  type="tel" 
                  placeholder="300 1234567" 
                  className="w-full bg-surface-container-high border-none rounded-2xl py-4 pl-14 pr-4 text-on-background focus:ring-1 focus:ring-primary/50 text-base font-bold"
                />
              </div>
            </div>

            <button 
              onClick={onLogin}
              className="w-full bg-tertiary-fixed text-on-tertiary-fixed font-headline font-bold py-4 rounded-full shadow-lg shadow-tertiary-fixed/20 active:scale-95 transition-all"
            >
              Send OTP
            </button>

            <div className="flex items-center gap-4 py-2">
              <div className="h-px flex-1 bg-outline-variant/20" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface/30">Secure Access</span>
              <div className="h-px flex-1 bg-outline-variant/20" />
            </div>

            <div className="flex flex-col items-center gap-4">
              <button className="w-20 h-20 rounded-full bg-secondary-container/10 border border-secondary/30 flex items-center justify-center group relative overflow-hidden">
                <div className="absolute inset-0 bg-secondary/5 group-hover:bg-secondary/20 transition-all animate-pulse" />
                <Fingerprint className="w-10 h-10 text-secondary relative z-10" />
              </button>
              <p className="text-[11px] font-bold tracking-widest text-on-surface/60 uppercase">Biometric Login</p>
            </div>
          </div>
        </GlassCard>

        <button 
          onClick={onLogin}
          className="w-full py-3.5 rounded-full border border-outline-variant/20 text-on-surface/80 text-sm font-bold hover:bg-surface-container-high transition-all flex items-center justify-center gap-2"
        >
          Continue as Guest <ArrowRight className="w-4 h-4" />
        </button>

        <footer className="mt-auto pt-8 text-center">
          <p className="text-xs text-on-surface/40 font-medium">
            New to Fluid? <span className="text-primary font-bold cursor-pointer hover:underline">Create an account</span>
          </p>
        </footer>
      </div>
    </motion.div>
  );
};

const DashboardScreen = ({ setScreen }: { setScreen: (s: Screen) => void; key?: any }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-surface px-6 pt-24 pb-32 max-w-screen-xl mx-auto space-y-8"
    >
      <TopBar />
      
      <section className="space-y-6">
        <GlassCard className="p-8 shadow-2xl overflow-visible">
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-on-surface-variant text-xs font-bold tracking-[0.2em] uppercase opacity-70">Total Liquidity</h2>
            <button className="text-primary">
              <Eye className="w-5 h-5" fill="currentColor" />
            </button>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-headline text-on-background font-extrabold text-5xl tracking-tight">1,240,500</span>
            <span className="font-headline text-primary font-bold text-lg">.00 PKR</span>
          </div>
          <div className="mt-8 flex gap-4 items-center">
            <div className="flex -space-x-3">
              {[IMAGES.contact1, IMAGES.contact2, IMAGES.contact3].map((img, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-surface overflow-hidden">
                  <img src={img} alt="Contact" className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container flex items-center justify-center text-[10px] font-bold text-on-surface">
                +12
              </div>
            </div>
            <p className="text-on-surface-variant text-[10px] font-bold tracking-wide uppercase opacity-60">Recent transfers to trusted associates</p>
          </div>
        </GlassCard>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Send, label: "Send Money", color: "primary", onClick: () => setScreen(Screen.Transfer) },
          { icon: Receipt, label: "Pay Bills", color: "secondary" },
          { icon: QrCode, label: "QR Pay", color: "tertiary-fixed" },
          { icon: CreditCard, label: "Top-up", color: "on-surface-variant text-on-surface-variant" }
        ].map((item, i) => {
          const ActionIcon = item.icon;
          return (
            <GlassCard 
              key={i} 
              className="p-6 group cursor-pointer hover:bg-primary/5 transition-all text-center flex flex-col items-center gap-3 border border-outline-variant/10 active:scale-95"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-1 transition-all ${
                item.color.includes("tertiary") ? "bg-tertiary-fixed/10 text-tertiary-fixed" :
                item.color.includes("secondary") ? "bg-secondary/10 text-secondary" :
                item.color.includes("primary") ? "bg-primary/10 text-primary" : "bg-on-surface-variant/10"
              }`}>
                <ActionIcon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold tracking-tight uppercase whitespace-nowrap">{item.label}</span>
            </GlassCard>
          );
        })}
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-headline font-bold text-xl text-primary">Recent Pulse</h3>
          <button className="text-tertiary-fixed text-sm font-bold flex items-center gap-1 hover:underline">
            View Ledger <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="space-y-4">
          {[
            { name: "K-Electric", desc: "Utility Payment • Today, 10:45 AM", amount: "-14,250", icon: Zap, iconBg: "bg-yellow-500/10 text-yellow-500" },
            { name: "JazzCash Transfer", desc: "To Ahmad Bilal • Yesterday", amount: "-5,000", icon: Wallet, iconBg: "bg-secondary/10 text-secondary" },
            { name: "Payoneer Inbound", desc: "Freelance Payment • Oct 24", amount: "+85,000", icon: TrendingUp, iconBg: "bg-tertiary-fixed/10 text-tertiary-fixed", positive: true },
            { name: "Daraz.pk", desc: "Online Purchase • Oct 22", amount: "-2,490", icon: ShoppingBag, iconBg: "bg-primary/10 text-primary" },
          ].map((tx, i) => {
            const TxIcon = tx.icon;
            return (
              <div key={i} className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl hover:bg-surface-container-high transition-all cursor-pointer border border-outline-variant/5">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tx.iconBg}`}>
                    <TxIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">{tx.name}</p>
                    <p className="text-[10px] font-bold text-on-surface-variant tracking-wide uppercase opacity-70">{tx.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-headline font-bold text-lg ${tx.positive ? "text-tertiary-fixed" : "text-error"}`}>{tx.amount}</p>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase opacity-50">PKR</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <GlassCard className="p-6 flex flex-col md:flex-row gap-6 items-center border border-primary/10 shadow-lg mt-8">
        <div className="flex-1 space-y-2">
          <h4 className="font-headline font-bold text-lg">Elevate Your Lifestyle</h4>
          <p className="text-sm text-on-surface-variant leading-relaxed font-medium">
            Unlock premium lounge access at Jinnah International and exclusive dining discounts across Karachi with your Fluid Ledger Platinum card.
          </p>
          <button className="mt-4 px-6 py-2.5 bg-primary text-on-primary rounded-full font-bold text-xs hover:scale-105 transition-all shadow-lg shadow-primary/20">Claim Perks</button>
        </div>
        <div className="w-full md:w-32 h-32 rounded-2xl overflow-hidden shrink-0 shadow-2xl border border-outline-variant/20">
          <img src={IMAGES.lifestyle} alt="Travel Perks" className="w-full h-full object-cover" />
        </div>
      </GlassCard>

      <button className="fixed bottom-28 right-6 w-14 h-14 bg-tertiary-fixed text-on-tertiary-fixed rounded-full shadow-[0_0_30px_rgba(202,253,0,0.4)] flex items-center justify-center z-[60] hover:scale-110 active:scale-95 transition-all">
        <Plus className="w-8 h-8" strokeWidth={3} />
      </button>

      <BottomNav currentScreen={Screen.Dashboard} setScreen={setScreen} />
    </motion.div>
  );
};

const TransferScreen = ({ setScreen }: { setScreen: (s: Screen) => void; key?: any }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-surface px-6 pt-24 pb-32 max-w-screen-xl mx-auto space-y-8"
    >
      <TopBar title="Send Money" showBack onBack={() => setScreen(Screen.Dashboard)} />
      
      <header className="mb-8">
        <h2 className="font-headline font-extrabold text-3xl tracking-tight text-on-background mb-2">Send Money</h2>
        <p className="text-on-surface-variant font-bold tracking-wide uppercase text-xs opacity-70">Move funds across the globe instantly.</p>
      </header>

      <div className="flex gap-2 p-1.5 bg-surface-container-low rounded-full w-fit mb-8 border border-outline-variant/10">
        <button className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary-container font-headline font-bold text-sm">New Transfer</button>
        <button className="px-6 py-2.5 rounded-full text-on-surface-variant font-headline font-bold text-sm hover:text-on-surface transition-all">Favorites</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {[
          { icon: Wallet, label: "Bank Transfer", desc: "Send to any IBAN or local account", color: "bg-secondary-container/20 text-secondary" },
          { icon: Smartphone, label: "Mobile Wallet", desc: "EasyPaisa, JazzCash, or Phone", color: "bg-tertiary-fixed/10 text-tertiary-fixed" },
          { icon: QrCode, label: "Scan QR", desc: "Instant payments via QR code", color: "bg-primary-fixed/10 text-primary" },
        ].map((item, i) => {
          const MethodIcon = item.icon;
          return (
            <GlassCard key={i} className="p-6 group cursor-pointer hover:border-primary/30 transition-all border border-outline-variant/10">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${item.color}`}>
                <MethodIcon className="w-6 h-6" />
              </div>
              <h3 className="font-headline font-bold text-lg mb-1">{item.label}</h3>
              <p className="text-xs font-medium text-on-surface-variant">{item.desc}</p>
            </GlassCard>
          );
        })}
      </div>

      <section className="mb-10">
        <div className="flex justify-between items-end mb-6 px-1">
          <h3 className="font-headline font-bold text-xl">Recent Contacts</h3>
          <button className="text-primary font-bold text-sm">View All</button>
        </div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1">
          <div className="flex flex-col items-center gap-3 shrink-0">
            <button className="w-16 h-16 rounded-full border-2 border-dashed border-outline-variant flex items-center justify-center hover:border-primary transition-colors">
              <Plus className="w-6 h-6 text-on-surface/30" />
            </button>
            <span className="text-[10px] font-bold tracking-wide uppercase text-on-surface-variant">Add New</span>
          </div>
          {[
            { name: "Amna K.", img: IMAGES.contact3, badge: Zap, badgeColor: "bg-tertiary-fixed text-on-tertiary-fixed" },
            { name: "Zaid A.", img: IMAGES.contact4 },
            { name: "Sarah M.", img: IMAGES.contact5, badge: Star, badgeColor: "bg-secondary text-on-secondary" },
            { name: "Umar J.", img: IMAGES.contact2 },
            { name: "Hiba R.", img: IMAGES.contact1 },
          ].map((contact, i) => {
            const BadgeIcon = contact.badge;
            return (
              <motion.div key={i} whileTap={{ scale: 0.95 }} className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group">
                <div className="relative w-16 h-16">
                  <img src={contact.img} className="w-full h-full rounded-full object-cover border-2 border-transparent group-hover:border-primary/50 transition-all grayscale group-hover:grayscale-0" />
                  {BadgeIcon && (
                    <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-surface ${contact.badgeColor}`}>
                      <BadgeIcon className="w-3 h-3" fill="currentColor" />
                    </div>
                  )}
                </div>
                <span className="text-[11px] font-bold text-on-background">{contact.name}</span>
              </motion.div>
            );
          })}
        </div>
      </section>

      <GlassCard className="p-8 border border-outline-variant/10">
        <div className="relative z-10">
          <h3 className="font-headline font-extrabold text-2xl mb-8">Quick Amount</h3>
          <div className="mb-10">
            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant mb-3 block">Enter PKR Amount</label>
            <div className="flex items-baseline gap-2">
              <span className="font-headline font-extrabold text-5xl tracking-tighter text-on-background">25,000</span>
              <span className="font-headline text-sm font-bold text-primary opacity-80 uppercase tracking-widest">PKR</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3 mb-10">
            {["500", "1000", "5000", "10000"].map((amount) => (
              <button key={amount} className="py-2.5 rounded-full border border-outline-variant/20 text-xs font-bold hover:bg-primary-container hover:text-on-primary transition-all active:scale-95">{amount}</button>
            ))}
          </div>
          <button className="w-full bg-tertiary-fixed text-on-tertiary-fixed font-headline font-extrabold py-5 rounded-full flex items-center justify-center gap-3 shadow-xl shadow-tertiary-fixed/20 hover:scale-[1.01] active:scale-[0.98] transition-all">
            Continue Transfer <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </GlassCard>

      <BottomNav currentScreen={Screen.Transfer} setScreen={setScreen} />
    </motion.div>
  );
};

const AnalyticsScreen = ({ setScreen }: { setScreen: (s: Screen) => void; key?: any }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-surface px-6 pt-24 pb-32 max-w-screen-xl mx-auto space-y-8"
    >
      <TopBar title="Analytics" />
      
      <section>
        <h1 className="font-headline font-extrabold text-4xl tracking-tight mb-2">Analytics</h1>
        <p className="text-on-surface-variant font-bold tracking-wide uppercase text-[10px] opacity-70">AI-powered insights for your financial growth.</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
          <GlassCard className="lg:col-span-2 p-8 flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-tertiary-fixed" fill="currentColor" />
                <span className="text-tertiary-fixed font-bold tracking-[0.3em] text-[10px] uppercase">AI ADVISOR</span>
              </div>
              <h2 className="font-headline text-3xl font-bold leading-tight mb-6">
                You're on track to save <span className="text-tertiary-fixed underline decoration-tertiary-fixed/30 underline-offset-8">14,200 PKR</span> more than last month.
              </h2>
              <p className="text-on-surface-variant font-medium text-lg leading-relaxed max-w-md opacity-80">
                Your spending on <span className="text-on-background font-bold px-1.5 py-0.5 bg-surface-container rounded-lg">Dining</span> has decreased by 12%. Consider moving these surplus funds to your "Tech Stack" goal.
              </p>
            </div>
            <div className="mt-8">
              <button className="bg-tertiary-fixed text-on-tertiary-fixed px-10 py-4 rounded-full font-bold text-sm shadow-xl shadow-tertiary-fixed/20 hover:scale-105 transition-all">
                Apply Strategy
              </button>
            </div>
          </GlassCard>

          <GlassCard className="p-8 flex flex-col items-center justify-center text-center">
            <div className="relative w-40 h-40 mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="72" className="text-surface-container-highest" fill="transparent" stroke="currentColor" strokeWidth="10" />
                <circle cx="80" cy="80" r="72" className="text-primary" fill="transparent" stroke="currentColor" strokeWidth="10" strokeDasharray={452.3} strokeDashoffset={126} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-headline font-extrabold mb-1">72%</span>
                <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">of budget</span>
              </div>
            </div>
            <h3 className="text-on-surface-variant text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Monthly Outflow</h3>
            <div className="text-3xl font-headline font-extrabold">148,000.00 <span className="text-xs text-on-surface-variant opacity-60">PKR</span></div>
          </GlassCard>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <GlassCard className="lg:col-span-7 p-8">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-headline text-xl font-bold">Spending Breakdown</h3>
            <button className="px-4 py-2 rounded-full border border-outline-variant/20 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary">This Month</button>
          </div>
          <div className="space-y-8">
            {[
              { label: "Food & Dining", amount: "42,500.00", pct: "35%", icon: Utensils, color: "bg-secondary" },
              { label: "Utility Bills", amount: "68,200.00", pct: "55%", icon: Receipt, color: "bg-primary" },
              { label: "Shopping", amount: "37,300.00", pct: "28%", icon: ShoppingBag, color: "bg-tertiary-fixed" },
            ].map((item, i) => {
              const CategoryIcon = item.icon;
              return (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color.replace('bg-', 'bg-')}/10 ${item.color.replace('bg-', 'text-')}`}>
                    <CategoryIcon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-3">
                      <span className="font-bold">{item.label}</span>
                      <span className="font-bold text-on-background">{item.amount} <span className="text-[10px] text-on-surface-variant opacity-60 ml-0.5">PKR</span></span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full transition-all duration-1000`} style={{ width: item.pct }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-5 p-8">
          <h3 className="font-headline text-xl font-bold mb-10">Savings Goals</h3>
          <div className="space-y-10">
            {[
              { type: "REAL ESTATE", name: "New Apartment", pct: 82, current: "2.4M", target: "3.0M" },
              { type: "TECH UPGRADE", name: "Workstation 2.0", pct: 45, current: "450k", target: "1.0M" },
            ].map((goal, i) => (
              <div key={i}>
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <div className="text-[10px] text-primary tracking-[0.3em] font-bold mb-1 opacity-80">{goal.type}</div>
                    <div className="font-headline font-bold text-xl">{goal.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-tertiary-fixed font-headline font-extrabold text-2xl">{goal.pct}%</div>
                    <div className="text-[10px] text-on-surface-variant font-bold opacity-60 uppercase">{goal.current} / {goal.target} PKR</div>
                  </div>
                </div>
                <div className="h-4 w-full bg-surface-container-highest rounded-full overflow-hidden p-1">
                  <div className="h-full bg-tertiary-fixed rounded-full shadow-[0_0_15px_rgba(202,253,0,0.5)] transition-all duration-1000" style={{ width: `${goal.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 p-5 rounded-2xl border border-dashed border-outline-variant/30 flex items-center justify-center gap-3 font-bold text-xs uppercase tracking-widest text-on-surface/50 hover:bg-surface-container hover:text-primary transition-all active:scale-95">
            <Plus className="w-4 h-4" /> Create New Goal
          </button>
        </GlassCard>
      </div>

      <GlassCard className="p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h3 className="font-headline text-2xl font-bold">Monthly Cashflow</h3>
            <p className="text-on-surface-variant text-sm font-bold tracking-wide uppercase opacity-70 mt-1">Comparison between Earnings and Expenses</p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_8px_rgba(155,168,255,0.4)]" />
              <span className="text-xs font-bold tracking-widest text-on-surface/60">INCOME</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-secondary-dim shadow-[0_0_8px_rgba(126,81,255,0.4)]" />
              <span className="text-xs font-bold tracking-widest text-on-surface/60">SPENT</span>
            </div>
          </div>
        </div>

        <div className="h-72 flex items-end justify-between gap-2 md:gap-8 px-2 overflow-x-auto no-scrollbar">
          {[
            { month: "Jan", income: 60, spent: 40 },
            { month: "Feb", income: 75, spent: 50 },
            { month: "Mar", income: 65, spent: 45 },
            { month: "Apr", income: 90, spent: 30, active: true },
            { month: "May", income: 85, spent: 40, projection: true },
          ].map((bar, i) => (
            <div key={i} className={`flex-1 min-w-[60px] flex flex-col items-center gap-4 h-full ${bar.projection ? "opacity-30" : ""}`}>
              <div className="w-full flex justify-center gap-1.5 h-full items-end pb-1 border-b border-outline-variant/10">
                <div 
                  className={`w-4 rounded-t-lg transition-all duration-1000 ${bar.projection ? "border-2 border-dashed border-primary" : "bg-primary"} ${bar.active ? "shadow-[0_0_20px_rgba(155,168,255,0.5)]" : ""}`} 
                  style={{ height: `${bar.income}%` }} 
                />
                <div 
                  className={`w-4 rounded-t-lg transition-all duration-1000 ${bar.projection ? "border-2 border-dashed border-secondary-dim" : "bg-secondary-dim"} ${bar.active ? "shadow-[0_0_20px_rgba(126,81,255,0.5)]" : ""}`} 
                  style={{ height: `${bar.spent}%` }} 
                />
              </div>
              <span className={`text-[10px] font-extrabold tracking-widest uppercase ${bar.active ? "text-tertiary-fixed" : "text-on-surface-variant"}`}>{bar.month}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      <BottomNav currentScreen={Screen.Analytics} setScreen={setScreen} />
    </motion.div>
  );
};

// --- Main App Component ---

export default function App() {
  const [currentScreen, setScreen] = useState<Screen>(Screen.Splash);

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-tertiary-fixed selection:text-on-tertiary-fixed relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === Screen.Splash && (
          <SplashScreen key="splash" onComplete={() => setScreen(Screen.Onboarding)} />
        )}
        {currentScreen === Screen.Onboarding && (
          <OnboardingScreen key="onboarding" onNext={() => setScreen(Screen.Login)} />
        )}
        {currentScreen === Screen.Login && (
          <LoginScreen key="login" onLogin={() => setScreen(Screen.Dashboard)} />
        )}
        {currentScreen === Screen.Dashboard && (
          <DashboardScreen key="dashboard" setScreen={setScreen} />
        )}
        {currentScreen === Screen.Transfer && (
          <TransferScreen key="transfer" setScreen={setScreen} />
        )}
        {currentScreen === Screen.Analytics && (
          <AnalyticsScreen key="analytics" setScreen={setScreen} />
        )}
      </AnimatePresence>

      <div className="fixed inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay z-[200]">
        <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </div>
  );
}
