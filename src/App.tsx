/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Building2, 
  Search, 
  BarChart3, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Users, 
  Star,
  Menu,
  X
} from 'lucide-react';
import React, { useState, useEffect, ReactNode } from 'react';

// --- Shared Components ---

const Section = ({ children, className = "", id = "" }: { children: ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`section-padding ${className}`}>
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

const Badge = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-light text-brand mb-4">
    {children}
  </span>
);

// --- Navigation ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Marketplace', href: '#marketplace' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-3' : 'bg-white border-b border-gray-100 py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center text-gray-900">
        <div className="flex items-center gap-2 cursor-pointer" id="nav-logo">
          <Building2 className="text-brand w-8 h-8" />
          <span className="text-xl font-bold tracking-tight text-brand">Sure Deal Properties</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-brand transition-colors">
              {link.name}
            </a>
          ))}
          <button className="btn-primary text-sm py-2 px-6" id="btn-login-desktop">Login</button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} id="mobile-menu-toggle">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 absolute w-full left-0 py-4 px-4 flex flex-col gap-4 shadow-lg"
          id="mobile-menu"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="btn-primary w-full" id="btn-login-mobile">Login</button>
        </motion.div>
      )}
    </nav>
  );
};

// --- Hero Section ---

const Hero = () => {
  return (
    <div className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 md:px-8 lg:px-16 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.6 }}
        >
          <Badge>New: AI-Powered Deal Analysis V2.0</Badge>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 tracking-tight">
            Find Your Next <span className="text-brand">High-Yield</span> Property Deal
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
            The professional platform connecting property investors with verified sourcers and exclusive below-market-value deals across the UK.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary" id="hero-btn-primary">Get Started Free</button>
            <button className="btn-secondary" id="hero-btn-secondary">Browse Marketplace</button>
          </div>
          
          <div className="mt-12 flex flex-wrap gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-brand w-5 h-5" />
              <span>Verified Sourcers</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="text-brand w-5 h-5" />
              <span>AI Deal Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="text-brand w-5 h-5" />
              <span>Real-time Alerts</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="relative"
           id="hero-visual"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-gray-100">
            <img 
              src="https://picsum.photos/seed/property-hero/1200/800" 
              alt="Premium UK Property"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4">
               <div className="bg-brand/10 p-2 rounded-lg">
                 <BarChart3 className="text-brand w-6 h-6" />
               </div>
               <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase">Average Yield</p>
                  <p className="text-lg font-bold text-gray-900">8.4%</p>
               </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
             <div className="flex items-center gap-4 mb-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                       <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                    </div>
                  ))}
                </div>
                <span className="font-semibold text-sm">Joined by 1,000+ Investors</span>
             </div>
             <p className="text-xs text-gray-500">Connecting seriously vetted opportunities.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// --- Features ---

const Features = () => {
  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand" />,
      title: "Verified Deal Sourcers",
      description: "Every sourcer on our platform undergoes a rigorous 5-step verification process to ensure transparency and reliability."
    },
    {
      icon: <Zap className="w-8 h-8 text-brand" />,
      title: "AI-Powered Deal Analysis",
      description: "Our proprietary AI models analyze hundreds of data points to calculate accurate yields, ROIs, and market trends instantly."
    },
    {
      icon: <Building2 className="w-8 h-8 text-brand" />,
      title: "Real-Time Investment Alerts",
      description: "Get notified the second a deal matching your specific criteria hits the market. Never miss an opportunity again."
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-brand" />,
      title: "High-Yield Opportunities",
      description: "Focus on deals with verified high yields. We prioritize Below Market Value (BMV) properties across the UK."
    }
  ];

  return (
    <Section className="bg-gray-50" id="features">
      <div className="text-center mb-16">
        <Badge>Features</Badge>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Serious Property Investors</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Everything you need to source, analyze, and secure profitable UK property investments in one place.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            id={`feature-card-${idx}`}
          >
            <div className="bg-brand-light w-16 h-16 rounded-xl flex items-center justify-center mb-6">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

// --- How It Works ---

const HowItWorks = () => {
  const steps = [
    {
      title: "Browse Deals",
      description: "Search our vetted marketplace for high-yield properties filtered by location, yield, and investment style.",
      icon: <Search className="w-6 h-6" />
    },
    {
      title: "Analyse Opportunities",
      description: "Use our AI tools to view deep financial breakdowns, market comparables, and estimated renovation costs.",
      icon: <BarChart3 className="w-6 h-6" />
    },
    {
      title: "Connect & Invest",
      description: "Directly message the verified sourcer, book a viewing or secure the deal through our platform.",
      icon: <Users className="w-6 h-6" />
    }
  ];

  return (
    <Section id="how-it-works">
      <div className="text-center mb-16">
        <Badge>Process</Badge>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">A seamless path from discovery to acquisition in three simple steps.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-12 relative">
        {/* Connection Line (Desktop) */}
        <div className="hidden lg:block absolute top-1/4 left-1/4 right-1/4 h-0.5 border-t-2 border-dashed border-gray-200 -z-10"></div>
        
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center text-center" id={`how-it-works-step-${idx}`}>
            <div className="w-16 h-16 bg-brand text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-brand/20">
              {idx + 1}
            </div>
            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

// --- Marketplace Preview ---

const MarketplacePreview = () => {
  const properties = [
    {
      title: "Luxury 2-Bed City Apartment",
      location: "Manchester, UK",
      yield: "8.2%",
      price: "Â£185,000",
      type: "BTL",
      image: "https://picsum.photos/seed/manchester/600/400"
    },
    {
      title: "6-Bed Student HMO",
      location: "Birmingham, UK",
      yield: "12.5%",
      price: "Â£320,000",
      type: "HMO",
      image: "https://picsum.photos/seed/birmingham/600/400"
    },
    {
      title: "Victorian Refurbishment",
      location: "Liverpool, UK",
      yield: "N/A (Estimated 25% ROI)",
      price: "Â£120,000",
      type: "Flip",
      image: "https://picsum.photos/seed/liverpool/600/400"
    }
  ];

  return (
    <Section className="bg-gray-50" id="marketplace">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <Badge>Properties</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Marketplace Preview</h2>
          <p className="text-gray-600">Browse a selection of verified deals available right now.</p>
        </div>
        <button className="btn-secondary flex items-center gap-2 group" id="btn-view-all">
          View All Deals <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((prop, idx) => (
          <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group cursor-pointer" id={`property-card-${idx}`}>
            <div className="aspect-[4/3] relative overflow-hidden">
              <img 
                src={prop.image} 
                alt={prop.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand shadow-sm">
                {prop.type}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
                <MapPin className="w-3 h-3" />
                <span>{prop.location}</span>
              </div>
              <h3 className="text-lg font-bold mb-4">{prop.title}</h3>
              <div className="flex justify-between items-center py-4 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 font-medium">Price</p>
                  <p className="text-brand font-bold">{prop.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 font-medium">Yield</p>
                  <p className="text-gray-900 font-bold">{prop.yield}</p>
                </div>
              </div>
              <button className="w-full btn-primary text-sm py-2 mt-2" id={`btn-view-deal-${idx}`}>View Deal Details</button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

// --- Dual Audience ---

const DualAudience = () => {
  return (
    <Section id="audience">
      <div className="grid md:grid-cols-2 gap-12">
        {/* For Investors */}
        <div className="bg-brand text-white p-10 md:p-16 rounded-[40px] relative overflow-hidden" id="audience-investors">
          <div className="absolute -top-10 -right-10 opacity-10">
            <Building2 size={240} />
          </div>
          <h2 className="text-3xl font-bold mb-6">For Investors</h2>
          <ul className="space-y-4 mb-10">
            {[
              "Find high-yield deals across the UK",
              "Access verified below-market-value deals",
              "Save hundreds of hours in manual sourcing",
              "Use AI insights for rapid deal analysis"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 mt-0.5 text-brand-light flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button className="px-8 py-4 bg-white text-brand font-bold rounded-2xl hover:bg-gray-100 transition-colors shadow-xl" id="btn-investor-cta">
            Start Investing
          </button>
        </div>

        {/* For Sourcers */}
        <div className="bg-gray-900 text-white p-10 md:p-16 rounded-[40px] relative overflow-hidden" id="audience-sourcers">
          <div className="absolute -bottom-10 -right-10 opacity-10">
            <Users size={240} />
          </div>
          <h2 className="text-3xl font-bold mb-6">For Sourcers</h2>
          <ul className="space-y-4 mb-10">
            {[
              "Upload and showcase your deals to serious buyers",
              "Reach verified investors with capital ready to deploy",
              "Close deals faster with integrated communication",
              "Build your reputation as a top-tier sourcer"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 mt-0.5 text-brand flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button className="px-8 py-4 bg-brand text-white font-bold rounded-2xl hover:bg-brand-dark transition-colors shadow-xl" id="btn-sourcer-cta">
            List Your Deals
          </button>
        </div>
      </div>
    </Section>
  );
};

// --- Social Proof ---

const SocialProof = () => {
  return (
    <Section className="bg-gray-50" id="social-proof">
      <div className="grid md:grid-cols-4 gap-8 mb-20">
        {[
          { label: "Deals Listed", value: "1,000+" },
          { label: "Active Investors", value: "5,000+" },
          { label: "Capital Deployed", value: "Â£250M+" },
          { label: "Avg. Yield %", value: "8.9%" }
        ].map((stat, idx) => (
          <div key={idx} className="text-center" id={`stat-${idx}`}>
            <p className="text-4xl font-bold text-brand mb-2">{stat.value}</p>
            <p className="text-gray-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            name: "David Sterling",
            role: "Property Investor",
            content: "Sure Deal Properties has completely changed my workflow. I found my last HMO within 48 hours of joining. The verification process gives me peace of mind."
          },
          {
            name: "Emma Watson",
            role: "Full-time Sourcer",
            content: "As a sourcer, listing here is a no-brainer. I only speak with serious investors who have provided proof of funds. No more time-wasters."
          },
          {
            name: "Marcus Chen",
            role: "Portfolio Landlord",
            content: "The AI deal analysis is shockingly accurate. I can run the numbers on 10 properties in the time it used to take me to do one spreadsheet."
          }
        ].map((testimonial, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm" id={`testimonial-${idx}`}>
            <div className="flex gap-1 text-brand mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-gray-600 italic mb-6">"{testimonial.content}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                <img src={`https://i.pravatar.cc/100?u=${idx + 10}`} alt={testimonial.name} />
              </div>
              <div>
                <p className="font-bold text-sm">{testimonial.name}</p>
                <p className="text-xs text-brand font-medium">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

// --- Pricing ---

const Pricing = () => {
  const tiers = [
    {
      name: "Free Plan",
      price: "Â£0",
      description: "Perfect for exploring the marketplace",
      features: ["View 3 deals per week", "Basic property stats", "Marketplace support", "Email alerts (standard)"],
      cta: "Get Started",
      highlighted: false
    },
    {
      name: "Investor Pro",
      price: "Â£49",
      description: "For serious investors building portfolios",
      features: ["Unlimited deal access", "Full AI analysis suite", "Priority proof-of-funds check", "Early access to new deals", "WhatsApp notifications"],
      cta: "Try Investor Pro",
      highlighted: true
    },
    {
      name: "Sourcer Plan",
      price: "Â£99",
      description: "For professional deal sourcers",
      features: ["Unlimited deal listings", "Verified Sourcer badge", "Direct lead generation", "Performance analytics", "Dedicated account manager"],
      cta: "Join as Sourcer",
      highlighted: false
    }
  ];

  return (
    <Section id="pricing">
      <div className="text-center mb-16">
        <Badge>Pricing</Badge>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Choose the plan that fits your investment goals. No hidden fees.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {tiers.map((tier, idx) => (
          <div 
            key={idx} 
            className={`p-10 rounded-[32px] border transition-all duration-300 ${tier.highlighted ? 'border-brand bg-brand-light ring-4 ring-brand/5 shadow-2xl scale-105 z-10' : 'border-gray-200 hover:border-brand shadow-sm bg-white'}`}
            id={`pricing-tier-${idx}`}
          >
            <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-bold">{tier.price}</span>
              <span className="text-gray-500 font-medium">/month</span>
            </div>
            <p className="text-gray-600 text-sm mb-8">{tier.description}</p>
            <ul className="space-y-4 mb-8">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className={`w-5 h-5 ${tier.highlighted ? 'text-brand' : 'text-brand opacity-60'}`} />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 rounded-xl font-bold transition-all ${tier.highlighted ? 'bg-brand text-white hover:bg-brand-dark shadow-lg shadow-brand/20' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`} id={`btn-pricing-cta-${idx}`}>
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </Section>
  );
};

// --- Final CTA ---

const FinalCTA = () => {
  return (
    <Section className="pb-32">
       <div className="bg-brand rounded-[48px] p-12 md:p-24 text-center text-white relative overflow-hidden" id="final-cta">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.15),transparent_70%)]"></div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Start Finding Better Property Deals Today</h2>
          <p className="text-xl text-brand-light/80 mb-10 max-w-2xl mx-auto relative z-10">
            Join thousands of UK property professionals on the leading high-yield investment platform.
          </p>
          <button className="px-10 py-5 bg-white text-brand font-bold text-lg rounded-2xl hover:bg-gray-100 transition-all shadow-2xl relative z-10" id="btn-final-cta">
             Get Started Free
          </button>
       </div>
    </Section>
  );
};

// --- Footer ---

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Building2 className="text-brand w-8 h-8" />
              <span className="text-xl font-bold tracking-tight text-brand">Sure Deal Properties</span>
            </div>
            <p className="text-gray-500 max-w-xs mb-6">
              Connecting property investors with verified sourcers and exclusive below-market-value deals across the UK.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#marketplace" className="hover:text-brand transition-colors">Marketplace</a></li>
              <li><a href="#pricing" className="hover:text-brand transition-colors">Pricing</a></li>
              <li><a href="#how-it-works" className="hover:text-brand transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Success Stories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-brand transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">
            Â© {new Date().getFullYear()} Sure Deal Properties. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400">
             {/* Social placeholders */}
             <div className="hover:text-brand cursor-pointer">Twitter</div>
             <div className="hover:text-brand cursor-pointer">LinkedIn</div>
             <div className="hover:text-brand cursor-pointer">Instagram</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <MarketplacePreview />
        <DualAudience />
        <SocialProof />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
