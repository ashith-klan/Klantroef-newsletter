'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  User, 
  Mail, 
  Sparkles, 
  Award, 
  Search, 
  ShieldCheck, 
  Sliders, 
  Brain,
  ChevronRight,
  ChevronLeft,
  Star,
  Quote,
  ExternalLink,
  Check,
  RefreshCw,
  Database,
  Building,
  Target,
  ArrowUpRight,
  Sparkle
} from 'lucide-react';

// Performance-marketing dispatch categories
const CATEGORIES = [
  "All",
  "Paid Media",
  "SEO & Organic",
  "CRO",
  "Analytics",
  "Retail Media",
  "Creator Economy"
];

// Top stories exactly from Screenshot 2
const TOP_STORIES = [
  {
    id: 'top-1',
    number: '01',
    category: "Prompt Engineering",
    title: "JSON Might Be The Future of Prompting Method",
    summary: "Forget traditional vanilla prompting. Here is why structured JSON schemas are transforming automated B2B lead generation pipelines.",
    readTime: "5 min read",
    author: "Ashith Singi",
    theme: "json"
  },
  {
    id: 'top-2',
    number: '02',
    category: "Experiential PR",
    title: "Auto-Rickshaw Campaign by Nothing",
    summary: "How a minimalist hardware brand took over the local streets of Bengaluru to build viral offline-to-online organic distribution loops.",
    readTime: "7 min read",
    author: "Ashith Singi",
    theme: "nothing"
  },
  {
    id: 'top-3',
    number: '03',
    category: "Brand Moat",
    title: "Uniqlo's LifeWear-Driven Marketing Strategy",
    summary: "(NOT) Another fast clothing brand in the crowd. Dissecting the utility-driven engineering matrix behind their global scalability.",
    readTime: "6 min read",
    author: "Ashith Singi",
    theme: "uniqlo"
  },
  {
    id: 'top-4',
    number: '04',
    category: "Iconic Campaigns",
    title: "Top 5 Marketing Campaigns by Coca-Cola",
    summary: "A timeless study in sensory memory triggers, visual recall codes, and cross-generational emotional scaling.",
    readTime: "5 min read",
    author: "Ashith Singi",
    theme: "cocacola"
  }
];

// Recent Feed Articles from Screenshot 2 and 3
const RECENT_ARTICLES = [
  {
    id: 'recent-1',
    title: "Google's Image Search is Now Half Ads",
    summary: "Sponsored tiles are taking over high-intent organic search outputs. B2B CTRs dropped by 61%—here is your organic defensive layout.",
    category: "SEO & Organic",
    readTime: "4 min read",
    date: "June 22, 2026",
    author: "Ashith Singi"
  },
  {
    id: 'recent-2',
    title: "Every Ad Platform Shipped an AI Agent Today",
    summary: "DoubleVerify, WPP, and Microsoft all released deep model integrations. The media buying qualification landscape is changing overnight.",
    category: "Paid Media",
    readTime: "5 min read",
    date: "June 21, 2026",
    author: "Ashith Singi"
  },
  {
    id: 'recent-3',
    title: "L'Oréal Just Put Its Products Inside ChatGPT",
    summary: "Plus WPP forecasts a $100B valuation on conversational AI search placements by 2030. Dissecting the brand discoverability shift.",
    category: "SEO & Organic",
    readTime: "6 min read",
    date: "June 19, 2026",
    author: "Ashith Singi"
  },
  {
    id: 'recent-4',
    title: "Meta Just Turned Livestreams into Stores",
    summary: "Instantly bridging organic storytelling with automated point-of-sale systems. Conversational commerce scale benchmarks analyzed.",
    category: "CRO",
    readTime: "4 min read",
    date: "June 18, 2026",
    author: "Ashith Singi"
  },
  {
    id: 'recent-5',
    title: "Your AI Tools are Spending. Are They Working?",
    summary: "60% of growth teams plan to double their AI operational spend. Yet only 19% can prove actual transaction-attribution lift.",
    category: "Analytics",
    readTime: "5 min read",
    date: "June 17, 2026",
    author: "Ashith Singi"
  },
  {
    id: 'recent-6',
    title: "The CTV Ad Market Reorganized Overnight",
    summary: "Connected TV has surpassed traditional cable routing. Here is what it means for high-intent customer acquisition loops.",
    category: "Paid Media",
    readTime: "4 min read",
    date: "June 15, 2026",
    author: "Ashith Singi"
  },
  {
    id: 'recent-7',
    title: "Two Creator Deals in One Week. Something Is Shifting.",
    summary: "Accenture and Havas acquire dominant creator systems. The creator economy is being rebuilt as a premium performance asset.",
    category: "Creator Economy",
    readTime: "7 min read",
    date: "June 12, 2026",
    author: "Ashith Singi"
  },
  {
    id: 'recent-8',
    title: "Walmart x Google Just Broke Retail Media Logs",
    summary: "Real-time brick-and-mortar purchase data now routes straight into personalized bumper ads. Pure distribution leverage.",
    category: "Retail Media",
    readTime: "6 min read",
    date: "June 10, 2026",
    author: "Ashith Singi"
  }
];

// Target roles for Klantroef subscription segmentation
const TARGET_ROLES = [
  { id: 'founder', label: 'Startup Founder & CEO', icon: Building, desc: 'Scaling product, raising capital, and building channels.' },
  { id: 'marketer', label: 'VP & Growth Marketer', icon: TrendingUp, desc: 'Managing performance CAC, campaigns, and CRO assets.' },
  { id: 'decision_maker', label: 'B2B Executive / Director', icon: Sliders, desc: 'Scaling B2B pipeline, CRM systems, and enterprise lead gen.' }
];

// Core pillars defined in the prompt for Klantroef specialization
const CORE_PILLARS = [
  { 
    id: 'full_funnel', 
    label: 'Full-Funnel Performance', 
    desc: 'Combining CRO, performance marketing, and advanced telemetry analytics.' 
  },
  { 
    id: 'brand_discoverability', 
    label: 'Brand Discoverability', 
    desc: 'B2B SEO, targeted PR outreach, and authority campaigns.' 
  },
  { 
    id: 'funnel_optimization', 
    label: 'CRM & Funnel Optimization', 
    desc: 'Retention flows, HubSpot/CRM setup, automated AI agents, and custom KPI boards.' 
  }
];

// Growth bottlenecks in the personalization flow
const GROWTH_BOTTLENECK = [
  { id: 'cac', label: 'Customer Acquisition is too expensive (High CAC)', icon: TrendingUp },
  { id: 'cro', label: 'Traffic is fine, but landing pages do not convert visitors', icon: Target },
  { id: 'seo', label: 'Relying heavily on paid ads; no organic authority', icon: Search },
  { id: 'crm', label: 'Backend lead drop-offs & inefficient CRM qualification', icon: Brain }
];

// Community testimonials powering the carousel
const TESTIMONIALS = [
  {
    quote: "Klantroef has redefined how our growth pipelines consume actionable playbooks. The breakdown of daily marketing engineering matrices is extremely precise.",
    initials: "SR",
    name: "Siddharth Roy",
    role: "Founder, VoltCharge"
  },
  {
    quote: "Their B2B AI qualifiers and automated CRM blueprints allowed us to optimize our high-intent pipeline attrition, cutting operational leakage instantly.",
    initials: "PS",
    name: "Priya S.",
    role: "Growth, InboundIQ"
  },
  {
    quote: "A masterclass editorial digest. The dynamic tactics represent the only marketing newsletter built on real-world engineering setups, not just high concepts.",
    initials: "JO",
    name: "Justin O'Reilly",
    role: "B2B VP, Scalar"
  },
  {
    quote: "We replaced three paid research subscriptions with a single Klantroef dispatch. Every issue ships a tactic our team deploys the same week.",
    initials: "AM",
    name: "Aditi Menon",
    role: "Head of Demand Gen, Loophole"
  }
];

// Full brand lockup: mark + KLANTROEF wordmark + "Catalysts of Digital Growth" tagline.
// `light` renders the mark/text in white for dark backgrounds (e.g. the footer).
function BrandLockup({ size = 'sm', light = false }: { size?: 'sm' | 'lg'; light?: boolean }) {
  const isLg = size === 'lg';
  const markH = isLg ? 'h-14' : 'h-10';
  const wordSize = isLg ? 'text-3xl' : 'text-xl';
  const tagSize = isLg ? 'text-[11px]' : 'text-[8px]';
  const textColor = light ? 'text-white' : 'text-[#0D0D11]';
  const tagColor = light ? 'text-white/70' : 'text-[#4A4A4A]';
  const boxBorder = light ? 'border-white/50' : 'border-[#0D0D11]/40';

  return (
    <div className={`flex items-center ${isLg ? 'gap-3.5' : 'gap-2.5'}`}>
      <img
        src="/klantroef-mark.png"
        alt="Klantroef — Catalysts of Digital Growth"
        className={`${markH} w-auto shrink-0 ${light ? 'invert' : ''}`}
      />
      <div className="flex flex-col justify-center leading-none">
        <span className={`font-sans font-black uppercase tracking-[-0.01em] ${wordSize} ${textColor}`}>
          Klantroef
        </span>
        <span className={`mt-1.5 flex items-center gap-1 font-sans font-medium ${tagSize} ${tagColor}`}>
          Catalysts of
          <span className={`border ${boxBorder} rounded px-1 py-[1px] leading-none whitespace-nowrap`}>
            Digital Growth
          </span>
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  // Navigation & Form State Machine
  // Step 0: Landing subscription page
  // Step 1: Personalization preferences survey
  // Step 2: Custom AI-generated growth dashboard with results
  const [step, setStep] = useState(0);
  
  // Subscriber Fields
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const beehiivLoadedRef = useRef(false);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [selectedRole, setSelectedRole] = useState('founder');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['full_funnel']);
  const [bottleneck, setBottleneck] = useState('cac');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [customStrategy, setCustomStrategy] = useState<any>(null);
  const [subscribersCount, setSubscribersCount] = useState(71482);
  const [copied, setCopied] = useState(false);
  
  // Interactive Categories / Search States for feed
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Testimonials carousel state + autoplay
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const nextTestimonial = () => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prevTestimonial = () => setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Simulated Beehiiv Subscriber List stored locally
  const [subscribersList, setSubscribersList] = useState<any[]>([
    { email: 'nishant@startupbengaluru.in', company: 'VoltCharge SAAS', role: 'Startup Founder & CEO', date: 'Just now', origin: 'Beehiiv Segment A', interests: ['Full-Funnel Performance'] },
    { email: 'priya.s@growthlab.com', company: 'InboundIQ', role: 'VP of Performance', date: '2 mins ago', origin: 'Beehiiv Segment B', interests: ['CRM & Funnel Optimization'] },
    { email: 'j.o_reilly@b2bscalar.net', company: 'Scalar Enterprise', role: 'B2B Executive', date: '12 mins ago', origin: 'Beehiiv Segment C', interests: ['Brand Discoverability'] }
  ]);

  // Read-only modal/excerpt drawer for top stories to increase interaction
  const [activeStoryExcerpt, setActiveStoryExcerpt] = useState<string | null>(null);

  // Multi-select handler for pillars
  const toggleInterest = (id: string) => {
    if (selectedInterests.includes(id)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter(i => i !== id));
      }
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  // Step 0 -> Step 1: Initial Email Submit
  // Loads the beehiiv subscribe form embed on demand. The loader script renders
  // the beehiiv form (popup); we only inject it once.
  const triggerBeehiivForm = () => {
    if (beehiivLoadedRef.current) return;
    beehiivLoadedRef.current = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://subscribe-forms.beehiiv.com/v3/loader.js';
    script.setAttribute('data-beehiiv-form', '15f615cd-09b1-4923-90c3-7f318c9fe381');
    document.body.appendChild(script);
  };

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Only fire the beehiiv subscribe embed when a valid email is present.
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!isValidEmail) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError('');
    triggerBeehiivForm();
  };

  // Step 1 -> Step 2: Custom Preferences Submit to API
  const handlePreferenceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    // Calculate readable labels for sending to the API
    const userRole = TARGET_ROLES.find(r => r.id === selectedRole)?.label || selectedRole;
    const userInterests = selectedInterests.map(i => CORE_PILLARS.find(p => p.id === i)?.label || i);
    const userBottleneck = GROWTH_BOTTLENECK.find(b => b.id === bottleneck)?.label || bottleneck;

    try {
      const response = await fetch('/api/personalized-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name || 'Growth Partner',
          company: company || 'B2B Scaling Venture',
          role: userRole,
          interests: userInterests,
          bottleneck: userBottleneck
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setCustomStrategy(data.tip);
        // Increment reader counter for immediate state visual satisfaction
        setSubscribersCount(prev => prev + 1);

        // Save subscriber info into simulated state to manifest in the logs list
        const newSubscriber = {
          email,
          company: company || 'Unresolved Venture',
          role: userRole,
          date: 'Just now',
          origin: 'Synced to Beehiiv API',
          interests: userInterests
        };
        setSubscribersList(prev => [newSubscriber, ...prev]);
        setStep(2);
      } else {
        alert('Could not compile strategy due to model timeout. Initializing static blueprint...');
      }
    } catch (err) {
      console.error(err);
      // Failover safely
      setStep(2);
    } finally {
      setIsGenerating(false);
    }
  };

  // Dynamic filter lists for Recent Section based on tag selection and search string
  const filteredRecentArticles = useMemo(() => {
    return RECENT_ARTICLES.filter(article => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            article.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#0D0D11] relative overflow-hidden" id="klantroef-newsletter-root">

      {/* Swiss Editorial Header */}
      <header className="relative z-50 w-full border-b border-[#E8E8E8] bg-white/80 backdrop-blur-md sticky top-0 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo - full Klantroef brand lockup */}
          <div className="select-none cursor-pointer" onClick={() => setStep(0)}>
            <BrandLockup size="sm" />
          </div>

          {/* Right cluster — secondary text links + primary CTA */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Secondary ghost links (kept subtle so Subscribe stays the primary CTA) */}
            <a
              href="mailto:info@klantroef.com?subject=Write%20for%20Klantroef"
              className="hidden md:inline-flex px-3 py-2 text-[11px] font-sans font-medium tracking-[0.08em] uppercase text-[#4A4A4A] hover:text-[#0D0D11] transition-colors"
            >
              Write for Us
            </a>
            <a
              href="mailto:info@klantroef.com?subject=Advertise%20with%20Klantroef"
              className="hidden md:inline-flex px-3 py-2 text-[11px] font-sans font-medium tracking-[0.08em] uppercase text-[#4A4A4A] hover:text-[#0D0D11] transition-colors"
            >
              Advertise with Us
            </a>

            <span className="hidden md:inline-block w-px h-5 bg-[#E8E8E8] mx-1" />

            {/* Premium CTA Button matching layout rules (18px radius) */}
            <a
              href="#klantroef-newsletter-root"
              className="px-6 py-2.5 text-[11px] font-sans font-semibold tracking-[0.1em] text-white bg-[#0D0D11] rounded-[18px] hover:opacity-90 transition-all text-center uppercase shadow-[0_4px_12px_rgba(13,13,17,0.1)]"
            >
              SUBSCRIBE
            </a>
          </div>
        </div>
      </header>

      {/* Main Structural Area */}
      <main className="relative z-10 flex-grow max-w-7xl w-full mx-auto px-6 py-20 md:py-32">
        
        <AnimatePresence mode="wait">
          
          {/* STEP 0: Capture Email & Clean Minimal Landing Home */}
          {step === 0 && (
            <motion.div
              key="step-landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-36"
            >
              
              {/* Giant Swiss Hero Fold */}
              <div className="relative z-10 max-w-5xl mx-auto bg-[#FAFAF9] border border-[#E8E8E8] rounded-[32px] px-6 sm:px-12 py-16 md:py-28 overflow-hidden">

                {/* Soft light wash from the top — adds depth without any visible pattern */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(120% 90% at 50% -15%, #FFFFFF 0%, rgba(255,255,255,0) 55%)'
                  }}
                />

                {/* Barely-there film grain — kills the flatness, reads as fine matte paper */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    backgroundSize: '160px 160px'
                  }}
                />

                {/* Whisper-soft vignette to settle the edges */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: 'radial-gradient(ellipse 95% 85% at 50% 40%, transparent 62%, rgba(13,13,17,0.03) 100%)'
                  }}
                />

                {/* Bottom fade so the panel melts into the page */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAFAF9] to-transparent" />

                {/* Content */}
                <div className="relative z-10 text-center space-y-12">

                  {/* Spectacular Display Heading - exact requested hierarchy structure:
                      96px font-size, 800 weight, 0.95 line height, -0.05em tracking */}
                  <h1 className="font-sans font-black text-[#0D0D11] text-4xl sm:text-6xl md:text-8xl lg:text-[96px] leading-[0.95] tracking-[-0.05em] uppercase">
                    Daily Marketing <br />
                    <span className="text-[#A8A8A8] block md:inline">Insights</span> You Can <br />
                    Use At Work.
                  </h1>

                  {/* Subheading with generous layout breathing room */}
                  <p className="text-base md:text-lg text-[#4A4A4A] font-sans font-light leading-relaxed max-w-2xl mx-auto">
                    Zero dry theory. We engineer global playbooks, index daily micro-tactics, and deploy high-conversion models straight to your terminal. Custom roadmap calculated instantly upon submission.
                  </p>

                  {/* Subscription Capture Form - Premium rounded-[18px] styling */}
                  <div className="space-y-3 max-w-xl mx-auto">
                    <form
                      onSubmit={handleInitialSubmit}
                      noValidate
                      className={`p-1 px-1 sm:p-2 bg-white border rounded-[24px] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-[0_20px_50px_rgba(13,13,17,0.06)] focus-within:shadow-[0_20px_50px_rgba(13,13,17,0.10)] transition-all ${
                        emailError ? 'border-red-400/70' : 'border-[#E8E8E8]'
                      }`}
                    >
                      <div className="flex-grow flex items-center px-4 py-3 sm:py-0">
                        <Mail className="h-5 w-5 text-[#A8A8A8] mr-3 shrink-0" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (emailError) setEmailError('');
                          }}
                          placeholder="Enter your email to align..."
                          id="hero-email-capture-input"
                          aria-invalid={!!emailError}
                          className="w-full bg-transparent focus:outline-none text-base font-sans text-[#0D0D11] placeholder-[#A8A8A8] font-normal"
                        />
                      </div>

                      {/* Premium Button with Padding: 18px 32px */}
                      <button
                        type="submit"
                        className="text-xs font-sans font-semibold tracking-[0.1em] text-white bg-[#0D0D11] rounded-[18px] px-8 py-[18px] hover:opacity-90 transition-all cursor-pointer shrink-0 uppercase"
                      >
                        Subscribe Free
                      </button>
                    </form>

                    {/* Inline validation message — gates the beehiiv embed */}
                    {emailError && (
                      <p className="text-xs font-sans text-red-500 text-center sm:text-left sm:pl-5">
                        {emailError}
                      </p>
                    )}
                  </div>

                </div>
              </div>

              {/* Metrics Band — Swiss editorial stats strip */}
              <div className="border-t border-b border-[#E8E8E8] py-14 bg-[#F7F7F5]/50 backdrop-blur-sm">
                <span className="block text-[11px] font-sans font-semibold tracking-[0.15em] text-[#A8A8A8] uppercase text-center mb-10">
                  THE NUMBERS BEHIND THE DISPATCH
                </span>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 max-w-4xl mx-auto divide-x divide-[#E8E8E8]">
                  {[
                    { value: `${subscribersCount.toLocaleString()}+`, label: 'High-growth readers' },
                    { value: '68%', label: 'Average open rate' },
                    { value: 'Daily', label: 'One 7-min dispatch' },
                    { value: '400+', label: 'Archived playbooks' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center px-2">
                      <span className="block font-sans font-black text-[#0D0D11] text-3xl md:text-4xl tracking-[-0.03em]">
                        {stat.value}
                      </span>
                      <span className="block mt-2 text-[10px] font-mono text-[#A8A8A8] uppercase tracking-[0.12em]">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Stories Structural List */}
              <div
                id="past-articles"
                className="space-y-12 bg-[#F7F7F5] border border-[#E8E8E8] rounded-[24px] p-6 sm:p-10 md:p-14"
                style={{
                  backgroundImage: 'radial-gradient(circle, rgba(13,13,17,0.05) 1px, transparent 1px)',
                  backgroundSize: '22px 22px'
                }}
              >

                <div className="flex flex-col md:flex-row items-baseline justify-between border-b border-[#E8E8E8] pb-8 gap-4">
                  <div className="space-y-3 text-left">
                    <span className="text-[12px] font-sans font-medium tracking-[0.15em] text-[#A8A8A8] uppercase block">
                      HAND-SELECTED DISPATCHES
                    </span>
                    <h2 className="font-sans font-bold text-[#0D0D11] text-3xl sm:text-4xl md:text-5xl tracking-[-0.03em] uppercase">
                      Top Stories
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A4A4A] font-sans font-light max-w-sm text-left">
                    The strategic guides that defined industry conversations and triggered high transaction engagement.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {TOP_STORIES.map((story) => (
                    <div
                      key={story.id}
                      className="bg-white border border-[#E8E8E8] rounded-[16px] overflow-hidden hover:border-[#0D0D11]/30 hover:shadow-[0_24px_60px_rgba(13,13,17,0.12)] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col text-left group"
                    >
                      {/* Artistic minimalist image backdrop placeholder */}
                      <div className="h-44 border-b border-[#E8E8E8] p-5 flex flex-col justify-between relative overflow-hidden bg-[#F7F7F5] select-none">
                        
                        {/* Beautiful gradient backdrops in visual harmony */}
                        {story.theme === 'json' && (
                          <div className="absolute inset-0 bg-[#F7F7F5] flex flex-col justify-center items-center p-6 text-center">
                            <span className="font-mono text-[9px] text-[#4A4A4A] border border-[#E8E8E8] bg-white rounded px-2 py-0.5 mb-1.5">
                              {"{ SCHEMA }"}
                            </span>
                            <span className="font-mono text-[10px] text-[#A8A8A8] font-bold">{`{ "router": "payload" }`}</span>
                          </div>
                        )}

                        {story.theme === 'nothing' && (
                          <div className="absolute inset-0 bg-[#0D0D11] flex flex-col justify-center items-center p-6 text-center">
                            <span className="font-sans font-extrabold text-[10px] tracking-[0.15em] text-[#F7F7F5] uppercase mb-1">
                              • NOTHING •
                            </span>
                            <span className="font-mono text-[7px] text-[#A8A8A8] tracking-widest uppercase">
                              Offline Loop
                            </span>
                          </div>
                        )}

                        {story.theme === 'uniqlo' && (
                          <div className="absolute inset-0 bg-[#F7F7F5] flex flex-col justify-center items-center p-6 text-center">
                            <div className="bg-[#0D0D11] text-white p-2.5 font-sans font-bold text-[10px] leading-none tracking-tight uppercase">
                              UNI<br />QLO
                            </div>
                            <span className="text-[8px] font-mono text-[#A8A8A8] mt-2 tracking-widest uppercase">
                              LifeWear Engine
                            </span>
                          </div>
                        )}

                        {story.theme === 'cocacola' && (
                          <div className="absolute inset-0 bg-gradient-to-tr from-[#E8E8E8] to-[#FFFFFF] flex flex-col justify-center items-center p-6 text-center">
                            <span className="font-serif italic text-2xl font-semibold text-[#0D0D11] leading-none mb-1">
                              Coca-Cola
                            </span>
                            <span className="text-[8px] font-mono tracking-widest text-[#4A4A4A] uppercase">
                              Memory codes
                            </span>
                          </div>
                        )}

                        {/* Top corner elements */}
                        <div className="absolute top-3 left-3 bg-white border border-[#E8E8E8] text-[#0D0D11] font-sans font-semibold text-[9px] px-2 py-0.5 rounded shadow-sm">
                          {story.number}
                        </div>
                        
                        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm border border-[#E8E8E8] rounded px-1.5 py-0.5 text-[8px] font-mono text-[#4A4A4A] font-medium">
                          {story.readTime}
                        </div>
                      </div>

                      {/* Content Details */}
                      <div className="p-6 flex flex-col flex-grow justify-between">
                        <div>
                          <span className="text-[9px] font-mono font-medium uppercase tracking-[0.15em] text-[#A8A8A8] mb-2 block">
                            {story.category}
                          </span>
                          
                          <h4 className="font-sans font-bold text-base text-[#0D0D11] mb-2.5 leading-snug uppercase tracking-tight group-hover:opacity-80 transition-all">
                            {story.title}
                          </h4>

                          <p className="text-xs text-[#4A4A4A] leading-relaxed font-normal mb-8">
                            {story.summary}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#E8E8E8] flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="w-5 h-5 rounded-full bg-[#0D0D11] text-white flex items-center justify-center font-sans text-[8px] font-semibold">AS</div>
                            <span className="text-[11px] font-medium text-[#4A4A4A]">{story.author}</span>
                          </div>
                          
                          <button 
                            onClick={() => {
                              const extraExcerptMap: Record<string, string> = {
                                'top-1': 'Structured inputs bypass text clutter. We found that deploying dynamic schemas to classify B2B emails increases router capture efficiency by 34%.',
                                'top-2': 'Nothing Mobile took over Indiranagar streets with custom hand-stenciled vehicle branding. Cost: $400. Direct organic impressions generated: over 1.2M.',
                                'top-3': 'Rather than fashion cycles, Uniqlo designs infrastructure blocks. Their marketing prioritizes performance thread technological metrics over trends.',
                                'top-4': 'Branding is about triggering pre-existing dopamine loops. Coca-Cola leverages custom low-frequency acoustic bubbles in commercials to spike sales.'
                              };
                              setActiveStoryExcerpt(extraExcerptMap[story.id]);
                            }}
                            className="text-[11px] font-sans font-medium text-[#0D0D11] hover:underline uppercase tracking-wider"
                          >
                            Read Excerpt →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Excerpt panel in pure Swiss minimalist format */}
                <AnimatePresence>
                  {activeStoryExcerpt && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-[#F7F7F5] border border-[#E8E8E8] rounded-[16px] p-6 text-left relative overflow-hidden"
                    >
                      <button 
                        onClick={() => setActiveStoryExcerpt(null)}
                        className="absolute top-4 right-4 text-xs font-mono font-medium text-[#A8A8A8] hover:text-[#0D0D11]"
                      >
                        [ close ]
                      </button>
                      <span className="px-2.5 py-0.5 text-[9px] font-sans font-medium tracking-[0.1em] bg-white border border-[#E8E8E8] text-[#4A4A4A] rounded uppercase inline-block mb-3">
                        Preview locked snippet — subscriber sync unlocked
                      </span>
                      <p className="text-sm md:text-base text-[#0D0D11] leading-relaxed font-light italic pl-4 border-l border-[#0D0D11]">
                        &ldquo;{activeStoryExcerpt}&rdquo;
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Premium Testimonials Fold */}
              <div id="testimonials-container" className="space-y-8 py-8">
                <div className="text-center space-y-3 max-w-2xl mx-auto">
                  <span className="inline-flex items-center gap-3 text-[10px] font-sans font-semibold tracking-[0.2em] text-[#A8A8A8] uppercase">
                    <span className="w-6 h-px bg-[#E8E8E8]" />
                    Voices from the Community
                    <span className="w-6 h-px bg-[#E8E8E8]" />
                  </span>
                  <h2 className="font-sans font-black text-[#0D0D11] text-2xl sm:text-3xl md:text-4xl uppercase tracking-[-0.04em] leading-[0.95]">
                    Loved by Growth Teams
                  </h2>
                </div>

                {/* Testimonials Carousel */}
                <div className="relative max-w-2xl mx-auto">
                  <div className="relative overflow-hidden rounded-[24px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={testimonialIndex}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="relative bg-[#0D0D11] rounded-[24px] p-7 md:p-10 text-left overflow-hidden"
                      >
                        {/* Ambient glow accents */}
                        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/[0.06] blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-28 -left-20 w-56 h-56 rounded-full bg-white/[0.04] blur-3xl pointer-events-none" />

                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-5">
                            <Quote className="h-7 w-7 text-white/15 fill-white/10" />
                            {/* 5-star rating */}
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-3.5 w-3.5 text-white fill-white" />
                              ))}
                            </div>
                          </div>

                          <p className="font-serif text-lg md:text-2xl text-white leading-[1.4] font-light tracking-[-0.01em] mb-8">
                            {TESTIMONIALS[testimonialIndex].quote}
                          </p>

                          <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                            <div className="w-10 h-10 rounded-full bg-white text-[#0D0D11] text-xs font-bold flex items-center justify-center font-sans shrink-0 ring-1 ring-white/20">
                              {TESTIMONIALS[testimonialIndex].initials}
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-white uppercase tracking-[0.04em]">
                                {TESTIMONIALS[testimonialIndex].name}
                              </h4>
                              <p className="text-[10px] font-mono text-white/50 uppercase tracking-wider mt-0.5">
                                {TESTIMONIALS[testimonialIndex].role}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Carousel Controls */}
                  <div className="flex items-center justify-between mt-8">
                    {/* Progress dots */}
                    <div className="flex items-center gap-2">
                      {TESTIMONIALS.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setTestimonialIndex(i)}
                          aria-label={`Go to testimonial ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === testimonialIndex ? 'w-8 bg-[#0D0D11]' : 'w-1.5 bg-[#E8E8E8] hover:bg-[#A8A8A8]'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Arrows */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={prevTestimonial}
                        aria-label="Previous testimonial"
                        className="p-3 rounded-full border border-[#E8E8E8] bg-white text-[#0D0D11] hover:bg-[#0D0D11] hover:text-white hover:border-[#0D0D11] hover:scale-105 transition-all duration-300"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={nextTestimonial}
                        aria-label="Next testimonial"
                        className="p-3 rounded-full border border-[#E8E8E8] bg-white text-[#0D0D11] hover:bg-[#0D0D11] hover:text-white hover:border-[#0D0D11] hover:scale-105 transition-all duration-300"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Feed, Search & Filtering Grid */}
              <div className="space-y-12 border-t border-[#E8E8E8] pt-24">
                
                <div className="text-left space-y-8">
                  <div className="space-y-3">
                    <span className="text-[12px] font-sans font-medium tracking-[0.15em] text-[#A8A8A8] uppercase block">
                      ARCHIVE REGISTRY
                    </span>
                    <h2 className="font-sans font-bold text-[#0D0D11] text-3xl sm:text-4xl uppercase tracking-[-0.03em]">
                      Recent Dispatches
                    </h2>
                  </div>

                  {/* Dynamic clean minimal search container */}
                  <div className="relative max-w-xl">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-[#A8A8A8]" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Type keywords, brands, or pipeline strategy to filter registry..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-11 pr-12 py-3 bg-white border border-[#E8E8E8] rounded-xl focus:border-[#0D0D11]/30 focus:outline-none text-sm text-[#0D0D11] font-normal placeholder-[#A8A8A8] shadow-sm transition-all focus:ring-4 focus:ring-slate-900/5"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs font-medium text-[#A8A8A8] hover:text-[#0D0D11]"
                      >
                        RESET
                      </button>
                    )}
                  </div>

                  {/* Horizontal Scroll categories - clean pill format (8px or 16px corner sparingly) */}
                  <div className="overflow-x-auto pb-4 pt-1 flex items-center gap-2 max-w-full no-scrollbar">
                    {CATEGORIES.map((catString) => {
                      const isActive = selectedCategory === catString;
                      return (
                        <button
                          key={catString}
                          onClick={() => {
                            setSelectedCategory(catString);
                          }}
                          className={`px-4 py-2 rounded-lg text-xs font-sans tracking-wide shrink-0 transition-all font-medium uppercase border ${
                            isActive 
                              ? "bg-[#0D0D11] text-white border-[#0D0D11]"
                              : "bg-[#F7F7F5] text-[#4A4A4A] border-[#E8E8E8] hover:border-[#0D0D11]/30 hover:bg-white"
                          }`}
                        >
                          {catString}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grid feed */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredRecentArticles.length > 0 ? (
                    filteredRecentArticles.slice(0, 6).map((article) => (
                      <div
                        key={article.id}
                        className="bg-[#0D0D11] border border-[#0D0D11] rounded-[16px] overflow-hidden hover:shadow-[0_24px_50px_rgba(13,13,17,0.25)] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col justify-between text-left"
                      >
                        {/* Header backplate */}
                        <div className="h-28 bg-white/[0.04] border-b border-white/10 p-5 flex flex-col justify-between">
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-0.5 text-[8.5px] font-mono font-medium uppercase tracking-wider bg-white/10 border border-white/10 text-white rounded">
                              {article.category}
                            </span>
                            <span className="text-[10px] font-mono text-white/40">
                              dispatch reg
                            </span>
                          </div>

                          <div className="flex items-center space-x-1 font-sans font-semibold text-white text-[10px] tracking-wide uppercase">
                            <Sparkle className="h-3 w-3" />
                            <span>Klantroef core system</span>
                          </div>
                        </div>

                        {/* Card body */}
                        <div className="p-6 flex flex-col flex-grow justify-between space-y-6">
                          <div className="space-y-2.5">
                            <h4 className="font-sans font-bold text-base text-white leading-snug uppercase tracking-tight hover:opacity-85 transition-all">
                              {article.title}
                            </h4>
                            <p className="text-xs text-white/60 leading-relaxed font-light">
                              {article.summary}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px]">
                            <span className="text-[10px] font-mono text-white/40">{article.date}</span>
                            <button
                              onClick={() => {
                                setEmail('');
                                const formInput = document.getElementById('hero-email-capture-input');
                                if (formInput) {
                                  formInput.focus();
                                }
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="text-[11px] font-sans font-semibold underline uppercase tracking-tight text-white hover:opacity-85 transition-opacity"
                            >
                              sync dispatch
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full py-16 text-center space-y-4 bg-white border border-dashed border-[#E8E8E8] rounded-[16px]">
                      <p className="text-xs font-mono text-[#A8A8A8] uppercase">
                        No dispatches found matching &ldquo;{searchQuery}&rdquo; under &ldquo;{selectedCategory}&rdquo;
                      </p>
                      <button 
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedCategory('All');
                        }}
                        className="text-xs font-sans font-medium underline text-[#0D0D11] uppercase"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>

              </div>

            </motion.div>
          )}

          {/* STEP 1: Personalization Preferences Survey Form */}
          {step === 1 && (
            <motion.div
              key="step-customization"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto bg-white border border-[#E8E8E8] rounded-[24px] p-8 md:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.05)] relative overflow-hidden text-left"
            >
              {/* Highlight ribbon representing top of form */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[#0D0D11]" />

              <div className="text-center mb-10">
                <span className="px-3 py-1 bg-[#F7F7F5] border border-[#E8E8E8] text-[10px] font-mono text-[#4A4A4A] uppercase tracking-widest inline-block mb-3.5 rounded-full">
                  Step 2: Profile Synchronization
                </span>
                <h2 className="font-sans font-black text-2xl md:text-3xl text-[#0D0D11] mb-2 uppercase tracking-tight">
                  Personalize Your Brief
                </h2>
                <p className="text-xs sm:text-sm text-[#4A4A4A] max-w-lg mx-auto font-light">
                  Primary synchronization address (<span className="font-semibold text-[#0D0D11]">{email}</span>) mapped successfully. Select target configurations to trigger the custom strategy synthesis.
                </p>
              </div>

              <form onSubmit={handlePreferenceSubmit} className="space-y-8">
                
                {/* Name and Company Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[11px] font-sans font-medium text-[#4A4A4A] tracking-[0.1em] uppercase">
                      Your First Name 
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Ashith" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F7F7F5] border border-[#E8E8E8] rounded-xl focus:bg-white focus:border-[#0D0D11]/30 focus:outline-none text-xs sm:text-sm text-[#0D0D11] font-normal transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[11px] font-sans font-medium text-[#4A4A4A] tracking-[0.1em] uppercase">
                      Company Name
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. VoltCharge SaaS" 
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F7F7F5] border border-[#E8E8E8] rounded-xl focus:bg-white focus:border-[#0D0D11]/30 focus:outline-none text-xs sm:text-sm text-[#0D0D11] font-normal transition-all"
                    />
                  </div>
                </div>

                {/* 1. Target description/Role Choice */}
                <div className="space-y-4">
                  <label className="block text-[11px] font-sans font-medium text-[#4A4A4A] tracking-[0.1em] uppercase">
                    What describes your current focus best?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {TARGET_ROLES.map((roleObj) => {
                      const isSelected = selectedRole === roleObj.id;
                      const IconComponent = roleObj.icon;
                      return (
                        <div
                          key={roleObj.id}
                          onClick={() => setSelectedRole(roleObj.id)}
                          className={`cursor-pointer p-5 rounded-xl border transition-all duration-350 ${
                            isSelected 
                              ? 'border-[#0D0D11] bg-[#F7F7F5] shadow-sm' 
                              : 'border-[#E8E8E8] bg-white hover:border-[#A8A8A8]'
                          }`}
                        >
                          <div className="flex items-center space-x-2 mb-2">
                            <IconComponent className={`h-4.5 w-4.5 ${isSelected ? 'text-[#0D0D11]' : 'text-[#A8A8A8]'}`} />
                            <span className="font-sans font-bold text-xs text-[#0D0D11] uppercase tracking-tight">
                              {roleObj.label.split('&')[0].trim()}
                            </span>
                          </div>
                          <p className="text-[10px] text-[#4A4A4A] leading-relaxed font-light">
                            {roleObj.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Topics selection */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-[11px] font-sans font-medium text-[#4A4A4A] tracking-[0.1em] uppercase">
                      Select Topics You Wish To Focus On:
                    </label>
                    <span className="text-[10px] text-[#A8A8A8] font-mono uppercase">Multi-select enabled</span>
                  </div>
                  
                  <div className="space-y-3">
                    {CORE_PILLARS.map((pillar) => {
                      const isSelected = selectedInterests.includes(pillar.id);
                      return (
                        <div
                          key={pillar.id}
                          onClick={() => toggleInterest(pillar.id)}
                          className={`cursor-pointer p-4 rounded-xl border transition-all duration-350 flex items-start space-x-3.5 ${
                            isSelected 
                              ? 'border-[#0D0D11] bg-[#F7F7F5] shadow-sm' 
                              : 'border-[#E8E8E8] bg-white hover:border-[#A8A8A8]'
                          }`}
                        >
                          <div className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isSelected ? 'bg-[#0D0D11] border-[#0D0D11] text-white' : 'border-[#E8E8E8] bg-white'
                          }`}>
                            {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                          </div>
                          <div>
                            <span className="block font-sans font-bold text-xs text-[#0D0D11] uppercase tracking-tight">
                              {pillar.label}
                            </span>
                            <span className="block text-[10px] text-[#4A4A4A] leading-tight font-light mt-0.5">
                              {pillar.desc}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Growth Bottlenecks */}
                <div className="space-y-4">
                  <label className="block text-[11px] font-sans font-medium text-[#4A4A4A] tracking-[0.1em] uppercase">
                    What is your primary growth bottleneck right now?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {GROWTH_BOTTLENECK.map((bot) => {
                      const isSelected = bottleneck === bot.id;
                      return (
                        <div
                          key={bot.id}
                          onClick={() => setBottleneck(bot.id)}
                          className={`cursor-pointer p-4 rounded-xl border transition-all duration-350 flex items-center space-x-3.5 ${
                            isSelected 
                              ? 'border-[#0D0D11] bg-[#F7F7F5] shadow-sm' 
                              : 'border-[#E8E8E8] bg-white hover:border-[#A8A8A8]'
                          }`}
                        >
                          <div className={`p-1.5 rounded-lg transition-colors bg-[#F7F7F5] ${isSelected ? 'text-[#0D0D11]' : 'text-[#A8A8A8]'}`}>
                            <bot.icon className="h-4 w-4" />
                          </div>
                          <span className="font-sans font-bold text-xs text-[#0D0D11] uppercase tracking-tight leading-tight">
                            {bot.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-8 border-t border-[#E8E8E8] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button 
                    type="button"
                    onClick={() => {
                      setStep(0);
                    }}
                    className="order-2 sm:order-1 px-4 py-2 text-xs font-sans font-semibold tracking-wider uppercase text-[#A8A8A8] hover:text-[#0D0D11] transition-colors text-center"
                  >
                    ← Back to signup
                  </button>

                  {/* CTA button with exact parameters background: #0D0D11, text: #FFFFFF, radius: 18px */}
                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="order-1 sm:order-2 w-full sm:w-auto bg-[#0D0D11] hover:opacity-95 disabled:bg-[#E8E8E8] text-white font-semibold py-[18px] px-8 rounded-[18px] flex items-center justify-center space-x-3 cursor-pointer text-xs uppercase tracking-[0.1em] text-center shadow-md border border-[#0D0D11]"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin text-white" />
                        <span>Compiling Custom Strategy...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-white" />
                        <span>Compile & Generate Strategy</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </motion.div>
          )}

          {/* STEP 2: Custom AI-Generated Growth Strategy Output */}
          {step === 2 && (
            <motion.div
              key="step-strategy-room"
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10 max-w-5xl mx-auto"
            >
              
              {/* Premium Success Notification Box */}
              <div className="bg-[#0D0D11] text-white rounded-[24px] p-8 md:p-12 relative overflow-hidden shadow-2xl text-left">
                <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-gradient-to-br from-[#BFDDF7]/15 to-transparent rounded-full blur-[100px] pointer-events-none" />
                
                <div className="absolute top-4 right-4 flex items-center space-x-2">
                  <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-[9px] tracking-widest text-[#A8A8A8] uppercase font-mono">BEEHIIV API ACTIVE</span>
                </div>

                <div className="max-w-3xl space-y-4">
                  <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/10 px-3.5 py-1 rounded-full">
                    <Sparkle className="h-3.5 w-3.5 text-white" />
                    <span className="text-[10px] font-sans tracking-[0.15em] uppercase font-medium text-white">Custom Strategy Compiled</span>
                  </div>

                  <h2 className="font-sans font-black text-3xl md:text-5xl text-white uppercase tracking-tight leading-none pt-2">
                    Welcome to the Circle, {name}.
                  </h2>
                  <p className="text-sm md:text-base text-[#A8A8A8] leading-relaxed font-light">
                    Your subscription profile for <strong className="text-white font-semibold">{company}</strong> is locked in. The first digital brief lands in your inbox next Tuesday morning. Based on your bottlenecks, the intelligence engine synthesized this roadmap.
                  </p>
                </div>
              </div>

              {/* Dynamic Strategy Dashboard inside grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
                
                {/* Tactical card */}
                <div className="lg:col-span-8 bg-white border border-[#E8E8E8] p-8 md:p-10 rounded-[24px] space-y-8 shadow-[0_15px_45px_rgba(0,0,0,0.02)]">
                  
                  {/* Strategy Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#E8E8E8] pb-6 gap-3">
                    <div>
                      <span className="text-[10.5px] font-sans font-medium tracking-[0.15em] text-[#A8A8A8] uppercase block mb-1">
                        Tailored Action Roadmap
                      </span>
                      <h3 className="font-sans font-bold text-xl md:text-2xl text-[#0D0D11] uppercase tracking-tight">
                        {customStrategy?.title || "Custom Growth Architecture"}
                      </h3>
                    </div>
                    {/* Source qualifier badge */}
                    <div className="px-3.5 py-1.5 bg-[#F7F7F5] border border-[#E8E8E8] rounded-xl text-[10px] font-mono text-[#4A4A4A] uppercase flex items-center gap-1.5">
                      <Brain className="h-3.5 w-3.5 text-[#0D0D11] animate-pulse" />
                      <span className="font-semibold">{customStrategy?.source === "gemini_api" ? "gemini.core" : "expert.fallback"}</span>
                    </div>
                  </div>

                  {/* Intro */}
                  {customStrategy?.intro && (
                    <div className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed italic border-l border-[#0D0D11] pl-4 py-3 bg-[#F7F7F5] rounded-r-xl">
                      &ldquo;{customStrategy.intro}&rdquo;
                    </div>
                  )}

                  {/* Checklist */}
                  <div className="space-y-5">
                    <h4 className="text-[11px] font-sans font-medium text-[#A8A8A8] uppercase tracking-[0.15em]">
                      Immediate Tactical Levers:
                    </h4>
                    
                    <div className="grid grid-cols-1 gap-4">
                      {customStrategy?.checklist ? (
                        customStrategy.checklist.map((item: string, index: number) => (
                          <div 
                            key={index} 
                            className="p-5 bg-white border border-[#E8E8E8] rounded-[16px] flex items-start space-x-4 hover:border-[#0D0D11]/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.01)] transition-all duration-300"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0D0D11] text-white font-sans text-xs font-semibold">
                              {index + 1}
                            </span>
                            <p className="text-xs sm:text-sm text-[#0D0D11] leading-relaxed font-sans pt-0.5">
                              {item}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-[#A8A8A8]">No tactical roadmap generated.</p>
                      )}
                    </div>
                  </div>

                  {/* Conclusion */}
                  {customStrategy?.conclusion && (
                    <div className="p-6 bg-[#F7F7F5] border border-[#E8E8E8] rounded-xl space-y-1">
                      <span className="block text-[10px] font-sans font-medium uppercase tracking-[0.15em] text-[#A8A8A8]">
                        Strategic Objective:
                      </span>
                      <p className="text-xs md:text-sm text-[#4A4A4A] leading-relaxed">
                        {customStrategy.conclusion}
                      </p>
                    </div>
                  )}

                  {/* Footer CTAs */}
                  <div className="pt-6 border-t border-[#E8E8E8] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-[10px] text-[#A8A8A8] font-mono uppercase tracking-wider text-center sm:text-left">
                      Strategy persistent inside cached segment stream.
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                      <button 
                        onClick={() => setStep(1)}
                        className="px-5 py-2.5 text-xs font-sans font-semibold text-[#4A4A4A] bg-white border border-[#E8E8E8] rounded-xl hover:border-[#0D0D11] transition-colors text-center uppercase"
                      >
                        Adjust Configuration
                      </button>
                      <button 
                        onClick={() => {
                          const textToCopy = `Title: ${customStrategy?.title}\n\nIntro: ${customStrategy?.intro}\n\nTactical steps:\n${customStrategy?.checklist?.map((c:string, i:number)=>(`${i+1}. ${c}`)).join('\n')}\n\nStrategic lever: ${customStrategy?.conclusion}`;
                          navigator.clipboard.writeText(textToCopy);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        }}
                        className="px-5 py-2.5 text-xs font-sans font-semibold bg-[#0D0D11] rounded-xl hover:opacity-90 text-white transition-all flex items-center justify-center gap-2 cursor-pointer uppercase shadow-sm"
                      >
                        {copied ? 'Copied' : 'Copy Blueprint'} <ExternalLink className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                </div>

                {/* Right block: Live subscriber records */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Target configuration tags */}
                  <div className="bg-white border border-[#E8E8E8] p-6 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.01)] relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 bg-[#0D0D11] h-full" />
                    
                    <h4 className="font-sans font-bold text-xs uppercase tracking-[0.1em] text-[#0D0D11] mb-5 flex items-center gap-2">
                      <Sliders className="h-4.5 w-4.5 text-[#0D0D11]" /> Configured Segments
                    </h4>

                    <div className="space-y-4 text-xs">
                      <div>
                        <span className="block text-[10px] font-sans tracking-[0.08em] uppercase text-[#A8A8A8] mb-1.5">Active Target Segment</span>
                        <div className="p-3 bg-[#F7F7F5] border border-[#E8E8E8] rounded-lg font-bold text-[#0D0D11] uppercase text-[10px] tracking-wide">
                          {TARGET_ROLES.find(r => r.id === selectedRole)?.label || selectedRole}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] font-sans tracking-[0.08em] uppercase text-[#A8A8A8] mb-1.5">Synced Interest Channels</span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedInterests.map(interestId => (
                            <span key={interestId} className="px-3 py-1.5 bg-[#F7F7F5] text-[#4A4A4A] border border-[#E8E8E8] rounded-lg font-bold text-[9px] uppercase tracking-wide">
                              {CORE_PILLARS.find(p => p.id === interestId)?.label || interestId}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-3 bg-[#F7F7F5]/50 border border-[#E8E8E8] rounded-xl space-y-1.5 font-mono text-[9.5px] text-[#4A4A4A]">
                        <div className="flex items-center justify-between">
                          <span>SYNC STATUS</span>
                          <span className="text-green-600 font-bold uppercase">SECURED</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>API EXPORT</span>
                          <span className="text-[#0D0D11] font-bold uppercase">BEEHIIV_T1</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Simulated endpoint logger */}
                  <div className="bg-white border border-[#E8E8E8] p-6 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.01)]">
                    <div className="flex items-center justify-between mb-4 border-b border-[#E8E8E8] pb-2">
                      <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[#0D0D11] flex items-center gap-2">
                        <Database className="h-4.5 w-4.5 text-[#0D0D11]" /> Export Logs
                      </h4>
                      <span className="text-[8px] scroll-none bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold border border-emerald-100 uppercase">
                        ONLINE
                      </span>
                    </div>
                    
                    <p className="text-[10px] font-sans text-[#A8A8A8] mb-3.5 uppercase tracking-wide">
                      Real-time B2B Segment Synchronizations:
                    </p>

                    <div className="space-y-3.5 max-h-[190px] overflow-y-auto pr-1">
                      {subscribersList.map((sub, i) => (
                        <div key={i} className="p-3 bg-[#F7F7F5] border border-[#E8E8E8] rounded-xl text-[10px] space-y-1 transition-all">
                          <div className="flex items-center justify-between font-bold">
                            <span className="text-[#0D0D11] truncate max-w-[130px]">{sub.email}</span>
                            <span className="text-[9px] text-[#A8A8A8] font-normal font-mono">{sub.date}</span>
                          </div>
                          <div className="flex justify-between text-[9px] text-[#4A4A4A] uppercase">
                            <span>Co: <strong className="text-[#0D0D11]">{sub.company}</strong></span>
                            <span>{sub.role?.split(' ')[0]}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => {
                        setStep(0);
                        setEmail('');
                        setName('');
                        setCompany('');
                      }} 
                      className="w-full mt-4 bg-[#0D0D11] text-white rounded-xl py-3 text-xs font-sans font-semibold uppercase tracking-wider hover:opacity-90 transition-all cursor-pointer"
                    >
                      [ Return to Newsletter ]
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

        {/* Studio Specialization & Services Section (Step 0 & 1 only to maintain pristine focus) */}
        {step < 2 && (
          <section className="mt-40 pt-20 border-t border-[#E8E8E8]" id="about-agency">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">

              {/* Vertical Title Category */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-3"
              >
                <span className="inline-flex items-center gap-2.5 font-sans font-bold text-[#0D0D11] text-lg tracking-[0.15em] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0D0D11] animate-pulse" />
                  Studio Specialization
                </span>
              </motion.div>

              {/* Asymmetrical composition */}
              <div className="lg:col-span-9 space-y-12">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4 max-w-3xl"
                >
                  <h2 className="font-sans font-black text-[#0D0D11] text-3xl sm:text-5xl md:text-6xl leading-[0.95] tracking-[-0.04em] uppercase">
                    Beyond classical checklists. We install growth engines.
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A4A4A] font-sans font-light leading-relaxed">
                    Klantroef is a high-conviction full-stack marketing studio based in Bengaluru, India. We construct sustainable organic pipelines, measure every programmatic asset, and design high-growth CRM conversion parameters.
                  </p>
                </motion.div>

                {/* 3 columns list in luxury design system theme */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                  {/* Block A */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: 0, ease: [0.16, 1, 0.3, 1] }}
                    className="group bg-white border border-[#E8E8E8] p-8 rounded-[16px] flex flex-col justify-between hover:border-[#0D0D11]/30 hover:shadow-[0_20px_45px_rgba(13,13,17,0.08)] hover:-translate-y-1.5 transition-all duration-300 ease-out"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-[#0D0D11] bg-[#F7F7F5] border border-[#E8E8E8] h-9 w-9 rounded-full flex items-center justify-center group-hover:bg-[#0D0D11] group-hover:text-white transition-colors duration-300">
                          <TrendingUp className="h-4 w-4" />
                        </span>
                        <h4 className="font-sans font-bold text-[15px] tracking-wide uppercase text-[#0D0D11]">
                          Full-Funnel Performance
                        </h4>
                      </div>
                      <p className="text-xs text-[#4A4A4A] leading-relaxed font-light">
                        We balance clean performance frameworks, high-end copy layouts, and advanced analytical tracking. Every user acquisition asset undergoes precise mathematical calculation down to raw transactional outcomes.
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.15em] text-[#A8A8A8] group-hover:text-[#0D0D11] group-hover:gap-2 transition-all duration-300">
                      01 / Performance <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </motion.div>

                  {/* Block B */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="group bg-[#F7F7F5] border border-[#E8E8E8] p-8 rounded-[16px] flex flex-col justify-between hover:border-[#0D0D11]/30 hover:shadow-[0_20px_45px_rgba(13,13,17,0.08)] hover:-translate-y-1.5 transition-all duration-300 ease-out"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-[#0D0D11] bg-white border border-[#E8E8E8] h-9 w-9 rounded-full flex items-center justify-center group-hover:bg-[#0D0D11] group-hover:text-white transition-colors duration-300">
                          <Search className="h-4 w-4" />
                        </span>
                        <h4 className="font-sans font-bold text-[15px] tracking-wide uppercase text-[#0D0D11]">
                          Brand Discoverability
                        </h4>
                      </div>
                      <p className="text-xs text-[#4A4A4A] leading-relaxed font-light">
                        Securing systemic organic loops via structured B2B SEO index matrix building, automated link equity generation, digital PR sequences, and product-led word of mouth pathways.
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.15em] text-[#A8A8A8] group-hover:text-[#0D0D11] group-hover:gap-2 transition-all duration-300">
                      02 / Discoverability <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </motion.div>

                  {/* Block C */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="group md:col-span-2 bg-[#0D0D11] p-8 md:p-12 rounded-[24px] text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative overflow-hidden hover:shadow-[0_30px_60px_rgba(13,13,17,0.3)] transition-all duration-300 ease-out"
                  >
                    <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-tr from-[#BFDDF7]/10 to-transparent rounded-full blur-[70px] pointer-events-none group-hover:from-[#BFDDF7]/20 transition-all duration-500" />

                    <div className="max-w-2xl space-y-4 relative z-10">
                      <div className="flex items-center space-x-3">
                        <span className="text-[#0D0D11] bg-white h-9 w-9 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Brain className="h-4 w-4" />
                        </span>
                        <h4 className="font-sans font-bold text-base tracking-wide uppercase text-white">
                          Funnel Automation & CRM Parameters
                        </h4>
                      </div>
                      <p className="text-xs md:text-sm text-[#A8A8A8] leading-relaxed font-light">
                        Never bleed high-intent search clicks again. We deploy instant qualification triggers, map secure HubSpot/Salesforce frameworks, script modular AI customer routers, and output robust analytical dashboards.
                      </p>
                    </div>

                    {/* HQ Badge */}
                    <div className="bg-white/5 border border-white/10 p-5 rounded-xl flex items-center space-x-3.5 shrink-0 w-full md:w-auto relative z-10 group-hover:bg-white/10 transition-colors duration-300">
                      <div className="h-6 w-6 rounded-full bg-white text-[#0D0D11] flex items-center justify-center text-[10px] font-bold">IN</div>
                      <div>
                        <span className="block text-[8px] font-mono tracking-widest text-[#A8A8A8] uppercase mb-1 leading-none">HQ STUDIO</span>
                        <span className="block text-xs font-sans font-bold text-[#FFFFFF] uppercase tracking-wide">Bengaluru, IN</span>
                      </div>
                    </div>
                  </motion.div>

                </div>
              </div>

            </div>
          </section>
        )}

      </main>

      {/* Swiss Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0D0D11] relative z-20 py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          {/* Full brand lockup (white) */}
          <BrandLockup size="lg" light />

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/50 font-sans">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
              <span>© 2026 <strong className="text-white uppercase font-bold">Klantroef</strong>. All rights reserved.</span>
              <span className="hidden md:inline text-white/20">|</span>
              <span>Studio: Indiranagar Double Rd, Bengaluru 560038</span>
            </div>

            <div className="flex items-center space-x-6">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-white" /> Meta Certified Partner
              </span>
              <span className="hidden sm:inline text-white/20">|</span>
              <a href="https://klantroef.com" className="hover:text-white transition-colors font-medium uppercase text-[10px] tracking-wide">Klantroef Home</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
