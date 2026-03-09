import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  Handshake,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Menu,
  Network,
  Palette,
  PersonStanding,
  Radio,
  Sparkles,
  TrendingUp,
  Trophy,
  Twitter,
  Users,
  Video,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitWaitlist, useWaitlistCount } from "./hooks/useQueries";
import { useScrollAnimation } from "./hooks/useScrollAnimation";

/* ──────────────────────────────────────────
   Gradient Button Component
────────────────────────────────────────── */
function GradientButton({
  children,
  onClick,
  className = "",
  size = "default",
  disabled = false,
  type = "button",
  "data-ocid": dataOcid,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  size?: "default" | "lg" | "sm";
  disabled?: boolean;
  type?: "button" | "submit";
  "data-ocid"?: string;
}) {
  const sizeClasses =
    size === "lg"
      ? "px-8 py-4 text-lg"
      : size === "sm"
        ? "px-4 py-2 text-sm"
        : "px-6 py-3 text-base";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-ocid={dataOcid}
      className={`btn-gradient inline-flex items-center justify-center gap-2 rounded-full font-semibold text-white ${sizeClasses} ${className} disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
}

/* ──────────────────────────────────────────
   Section Title Component
────────────────────────────────────────── */
function SectionTitle({
  children,
  subtitle,
  centered = true,
}: {
  children: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
}) {
  return (
    <div className={`mb-14 ${centered ? "text-center" : ""}`}>
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-brand-charcoal relative inline-block gradient-underline ${centered ? "" : "gradient-underline-left"}`}
      >
        {children}
      </h2>
      {subtitle && (
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────
   Navigation
────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Community", href: "#community" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Benefits", href: "#benefits" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
        {/* Logo */}
        <button
          type="button"
          className="flex-shrink-0"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img
            src="/assets/uploads/image-1.png"
            alt="Collabrary"
            className="h-10 md:h-12 w-auto"
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid="nav.link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="text-sm font-medium text-brand-charcoal/80 hover:text-brand-purple transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-pink group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <GradientButton
            onClick={() => scrollTo("#contact")}
            data-ocid="nav.primary_button"
          >
            Join the Network
            <ArrowRight className="w-4 h-4" />
          </GradientButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-5 h-5 text-brand-charcoal" />
          ) : (
            <Menu className="w-5 h-5 text-brand-charcoal" />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-border shadow-lg">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="py-2 px-3 rounded-lg text-brand-charcoal font-medium hover:bg-secondary hover:text-brand-purple transition-all"
              >
                {link.label}
              </a>
            ))}
            <GradientButton
              onClick={() => scrollTo("#contact")}
              className="mt-2 w-full"
            >
              Join the Network
            </GradientButton>
          </div>
        </div>
      )}
    </header>
  );
}

/* ──────────────────────────────────────────
   Hero Section
────────────────────────────────────────── */
function HeroSection() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: "var(--gradient-brand)" }}
        />
        <div
          className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full opacity-8 blur-3xl"
          style={{
            background: "linear-gradient(135deg, #4A90E2, #8A4EE3)",
            opacity: 0.08,
          }}
        />
        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #8A4EE3 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="section-fade-up order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: "var(--gradient-brand)" }}
              />
              <span className="text-sm font-medium text-brand-purple">
                The Creative Networking Platform
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-brand-charcoal leading-[1.1] mb-6">
              Connect • <span className="gradient-brand-text">Collaborate</span>{" "}
              • Grow
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl">
              Collabrary connects creatives and media professionals with the
              right collaborators, helping them build networks, find
              opportunities, and grow professionally.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <GradientButton
                onClick={scrollToContact}
                size="lg"
                data-ocid="hero.primary_button"
              >
                Join the Network
                <ArrowRight className="w-5 h-5" />
              </GradientButton>
              <button
                type="button"
                onClick={() => {
                  document
                    .querySelector("#about")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border-2 border-border text-brand-charcoal font-semibold hover:border-brand-purple hover:text-brand-purple transition-all duration-200 text-lg"
              >
                Learn More
              </button>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {(
                  [
                    { letter: "P", bg: "#8A4EE3" },
                    { letter: "V", bg: "#FF5C8A" },
                    { letter: "D", bg: "#4A90E2" },
                    {
                      letter: "M",
                      bg: "linear-gradient(135deg, #8A4EE3, #FF5C8A)",
                    },
                  ] as { letter: string; bg: string }[]
                ).map(({ letter, bg }) => (
                  <div
                    key={letter}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: bg }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-brand-charcoal">
                  Join thousands
                </span>{" "}
                of creatives already networking
              </p>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-3xl blur-2xl opacity-20 scale-95"
                style={{ background: "var(--gradient-brand)" }}
              />
              <img
                src="/assets/generated/hero-illustration.dim_900x600.png"
                alt="Creative professionals collaborating"
                className="relative w-full max-w-lg lg:max-w-xl xl:max-w-2xl rounded-3xl shadow-glow animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   About Section
────────────────────────────────────────── */
function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 bg-secondary/30"
      data-ocid="about.section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="section-fade-up">
          <SectionTitle subtitle="We believe every creative deserves the right connections. Collabrary is the platform built to make that happen.">
            About Collabrary
          </SectionTitle>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto section-fade-up">
          {/* Mission Card */}
          <div className="bg-white rounded-2xl p-8 shadow-card card-hover relative overflow-hidden">
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
              style={{ background: "var(--gradient-purple-pink)" }}
            />
            <div className="mb-4 flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "var(--gradient-brand-subtle)" }}
              >
                <Sparkles className="w-5 h-5 text-brand-purple" />
              </div>
              <h3 className="font-display text-xl font-bold text-brand-charcoal">
                Our Mission
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed text-base">
              Collabrary aims to connect creatives and media professionals with
              the right collaborators, helping them build networks, find
              opportunities, and grow professionally.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white rounded-2xl p-8 shadow-card card-hover relative overflow-hidden">
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
              style={{ background: "var(--gradient-pink-blue)" }}
            />
            <div className="mb-4 flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "var(--gradient-brand-subtle)" }}
              >
                <TrendingUp className="w-5 h-5 text-brand-pink" />
              </div>
              <h3 className="font-display text-xl font-bold text-brand-charcoal">
                Our Vision
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed text-base">
              To make collaboration simple, meaningful, and accessible for every
              talent — regardless of their follower count, location, or career
              stage.
            </p>
          </div>
        </div>

        {/* Additional context paragraph */}
        <div className="mt-12 max-w-3xl mx-auto text-center section-fade-up">
          <p className="text-base text-muted-foreground leading-relaxed">
            Unlike traditional portfolio sites or social networks, Collabrary is
            built around{" "}
            <strong className="text-brand-charcoal">
              skills and collaboration goals
            </strong>{" "}
            — not popularity metrics. We match photographers with models,
            videographers with directors, designers with agencies, and brands
            with the talent they need. Every connection on Collabrary is
            purposeful.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   Services Section
────────────────────────────────────────── */
const services = [
  {
    icon: Network,
    title: "Creative Networking",
    description:
      "Connect with like-minded creatives in your field. Build a network that understands your craft and shares your ambition.",
    gradient: "var(--gradient-brand)",
    number: "01",
  },
  {
    icon: Handshake,
    title: "Collaboration Opportunities",
    description:
      "Find projects that match your skills and goals. Browse open collaborations or pitch your own ideas to find the perfect partner.",
    gradient: "var(--gradient-purple-pink)",
    number: "02",
  },
  {
    icon: Trophy,
    title: "Brand Partnerships",
    description:
      "Partner with brands and agencies to grow your career. Get discovered by companies looking for authentic creative talent.",
    gradient: "var(--gradient-pink-blue)",
    number: "03",
  },
  {
    icon: Sparkles,
    title: "Creative Project Matching",
    description:
      "Get intelligently matched with the right people for your next project based on skills, style, and collaboration preferences.",
    gradient: "var(--gradient-purple-blue)",
    number: "04",
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="section-fade-up">
          <SectionTitle subtitle="Four powerful ways Collabrary helps you build a thriving creative career.">
            What We Do
          </SectionTitle>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                data-ocid={`services.card.${i + 1}`}
                className="bg-white rounded-2xl p-6 shadow-card card-hover border border-border group section-fade-up relative overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Background gradient on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl"
                  style={{ background: service.gradient }}
                />

                {/* Number */}
                <div
                  className="font-display text-5xl font-black opacity-10 mb-4 leading-none"
                  style={{
                    background: service.gradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    opacity: 1,
                  }}
                >
                  {service.number}
                </div>

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${service.gradient}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: "#8A4EE3" }} />
                </div>

                <h3 className="font-display text-lg font-bold text-brand-charcoal mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   Community Section
────────────────────────────────────────── */
const community = [
  {
    icon: Camera,
    label: "Photographers",
    description: "Capture moments, find your creative team",
    color: "#8A4EE3",
  },
  {
    icon: Video,
    label: "Videographers",
    description: "Tell stories through motion and light",
    color: "#FF5C8A",
  },
  {
    icon: Palette,
    label: "Graphic Designers",
    description: "Shape brands and visual identities",
    color: "#4A90E2",
  },
  {
    icon: PersonStanding,
    label: "Models",
    description: "Connect with photographers and agencies",
    color: "#8A4EE3",
  },
  {
    icon: Radio,
    label: "Media Professionals",
    description: "Broadcast your expertise further",
    color: "#FF5C8A",
  },
  {
    icon: Building2,
    label: "Creative Agencies",
    description: "Discover and hire top creative talent",
    color: "#4A90E2",
  },
];

function CommunitySection() {
  return (
    <section id="community" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="section-fade-up">
          <SectionTitle subtitle="Collabrary is home to every type of creative professional. Whoever you are, there's a place for you here.">
            Built for Creatives
          </SectionTitle>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {community.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                data-ocid={`community.card.${i + 1}`}
                className="bg-white rounded-2xl p-6 shadow-card card-hover text-center group section-fade-up border border-border"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${item.color}15`,
                    border: `2px solid ${item.color}20`,
                  }}
                >
                  <Icon className="w-7 h-7" style={{ color: item.color }} />
                </div>
                <h3 className="font-display text-sm font-bold text-brand-charcoal mb-1 leading-tight">
                  {item.label}
                </h3>
                <p className="text-xs text-muted-foreground leading-snug">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   How It Works Section
────────────────────────────────────────── */
const steps = [
  {
    number: "01",
    title: "Create Your Profile",
    description:
      "Showcase your skills, portfolio, and collaboration goals. Tell the community what you do and what you're looking for.",
    icon: Users,
  },
  {
    number: "02",
    title: "Connect with Creatives",
    description:
      "Discover and connect with talent that matches your vision. Browse by skill, location, and collaboration type.",
    icon: Network,
  },
  {
    number: "03",
    title: "Collaborate on Projects",
    description:
      "Work together, grow together. Launch projects, share ideas, and build something remarkable as a team.",
    icon: Sparkles,
  },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="section-fade-up">
          <SectionTitle subtitle="Getting started on Collabrary is simple. Three steps to your first creative collaboration.">
            How It Works
          </SectionTitle>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-12 left-[calc(16.67%+16px)] right-[calc(16.67%+16px)] h-0.5 z-0"
            style={{ background: "var(--gradient-brand)" }}
          />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  data-ocid={`how.item.${i + 1}`}
                  className="relative text-center section-fade-up"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {/* Circle */}
                  <div className="flex justify-center mb-6">
                    <div
                      className="w-24 h-24 rounded-full flex flex-col items-center justify-center relative z-10 shadow-glow"
                      style={{ background: "var(--gradient-brand)" }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                      <span className="text-white text-xs font-bold mt-0.5 opacity-80">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <div className="bg-secondary/50 rounded-2xl p-6 border border-border">
                    <h3 className="font-display text-xl font-bold text-brand-charcoal mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   Benefits Section
────────────────────────────────────────── */
const benefits = [
  {
    icon: Users,
    title: "Networking",
    description:
      "Build a powerful creative network with professionals who share your vision, your passion, and your drive to create exceptional work.",
    stat: "10K+",
    statLabel: "Creatives",
    gradient: "var(--gradient-brand)",
  },
  {
    icon: Sparkles,
    title: "Exposure",
    description:
      "Get discovered by brands, agencies, and fellow creatives. Collabrary puts your work in front of the people who matter most.",
    stat: "500+",
    statLabel: "Brands",
    gradient: "var(--gradient-purple-pink)",
  },
  {
    icon: TrendingUp,
    title: "Career Opportunities",
    description:
      "Unlock new projects, partnerships, and career-defining moments. Every connection on Collabrary is a potential breakthrough.",
    stat: "2K+",
    statLabel: "Projects",
    gradient: "var(--gradient-pink-blue)",
  },
];

function BenefitsSection() {
  return (
    <section id="benefits" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="section-fade-up">
          <SectionTitle subtitle="Everything you need to level up your creative career — in one platform.">
            Why Collabrary?
          </SectionTitle>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                data-ocid={`benefits.card.${i + 1}`}
                className="bg-white rounded-2xl p-8 shadow-card card-hover border border-border group section-fade-up relative overflow-hidden"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Top gradient bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{ background: benefit.gradient }}
                />

                {/* Stat */}
                <div className="mb-5">
                  <div
                    className="font-display text-4xl font-black leading-none mb-0.5"
                    style={{
                      background: benefit.gradient,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {benefit.stat}
                  </div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {benefit.statLabel}
                  </div>
                </div>

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${benefit.gradient}20` }}
                >
                  <Icon className="w-6 h-6 text-brand-purple" />
                </div>

                <h3 className="font-display text-xl font-bold text-brand-charcoal mb-3">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   Contact / Join Section
────────────────────────────────────────── */
function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const { mutate: submitWaitlist, isPending } = useSubmitWaitlist();
  const { data: waitlistCount } = useWaitlistCount();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim() || !email.trim() || !role) {
      setFormError("Please fill in all fields to join the network.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    submitWaitlist(
      { name: name.trim(), email: email.trim(), role },
      {
        onSuccess: () => {
          setSubmitted(true);
          toast.success("Welcome to Collabrary! We'll be in touch soon.");
        },
        onError: () => {
          setFormError("Something went wrong. Please try again.");
          toast.error("Failed to submit. Please try again.");
        },
      },
    );
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(138,78,227,0.06) 0%, rgba(255,92,138,0.04) 50%, rgba(74,144,226,0.06) 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-15"
          style={{ background: "#8A4EE3" }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full blur-3xl opacity-10"
          style={{ background: "#4A90E2" }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="section-fade-up">
          <SectionTitle subtitle="Ready to take your creative career to the next level? Join our growing community.">
            Join the Network
          </SectionTitle>
        </div>

        {/* Waitlist counter */}
        {waitlistCount !== undefined && waitlistCount > BigInt(0) && (
          <div className="text-center mb-10 section-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border shadow-xs text-sm font-medium text-brand-charcoal">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "#8A4EE3" }}
              />
              {waitlistCount.toString()} creatives already in the network
            </span>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left: Contact Info */}
          <div className="section-fade-up">
            <h3 className="font-display text-2xl font-bold text-brand-charcoal mb-6 relative gradient-underline-left inline-block">
              Get in Touch
            </h3>

            <div className="space-y-6 mt-8">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--gradient-brand-subtle)" }}
                >
                  <Mail className="w-5 h-5 text-brand-purple" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
                    Email Us
                  </div>
                  <a
                    href="mailto:hello@collabrary.com"
                    className="text-brand-charcoal font-medium hover:text-brand-purple transition-colors"
                  >
                    hello@collabrary.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--gradient-brand-subtle)" }}
                >
                  <Users className="w-5 h-5 text-brand-pink" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
                    Follow Us
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    {[
                      {
                        Icon: Instagram,
                        href: "https://instagram.com/collabrary",
                        label: "Instagram",
                        color: "#FF5C8A",
                      },
                      {
                        Icon: Twitter,
                        href: "https://twitter.com/collabrary",
                        label: "Twitter / X",
                        color: "#333333",
                      },
                      {
                        Icon: Linkedin,
                        href: "https://linkedin.com/company/collabrary",
                        label: "LinkedIn",
                        color: "#4A90E2",
                      },
                    ].map(({ Icon, href, label, color }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="w-10 h-10 rounded-xl flex items-center justify-center border border-border bg-white hover:shadow-card transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <Icon className="w-4 h-4" style={{ color }} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Feature bullets */}
            <div className="mt-10 space-y-3">
              {[
                "Free to join — no hidden fees",
                "Skill-based matching, not follower counts",
                "Real projects with real collaborators",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-brand-purple" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="section-fade-up">
            <div className="bg-white rounded-2xl p-8 shadow-card border border-border">
              {submitted ? (
                <div
                  data-ocid="contact.success_state"
                  className="text-center py-8"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-brand-charcoal mb-3">
                    You're In!
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Welcome to the Collabrary network, {name}! We'll reach out
                    to <strong className="text-brand-charcoal">{email}</strong>{" "}
                    soon with your early access details.
                  </p>
                  <div className="mt-6 flex justify-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ background: "#8A4EE3" }}
                      />
                      Network access
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ background: "#FF5C8A" }}
                      />
                      Matching active
                    </span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-xl font-bold text-brand-charcoal mb-6">
                    Join the Waitlist
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <Label
                        htmlFor="join-name"
                        className="text-sm font-semibold text-brand-charcoal mb-1.5 block"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="join-name"
                        type="text"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        data-ocid="contact.input"
                        className="rounded-xl border-border focus:border-brand-purple"
                        autoComplete="name"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="join-email"
                        className="text-sm font-semibold text-brand-charcoal mb-1.5 block"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="join-email"
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        data-ocid="contact.input"
                        className="rounded-xl border-border focus:border-brand-purple"
                        autoComplete="email"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="join-role"
                        className="text-sm font-semibold text-brand-charcoal mb-1.5 block"
                      >
                        I am a...
                      </Label>
                      <Select value={role} onValueChange={setRole}>
                        <SelectTrigger
                          id="join-role"
                          data-ocid="contact.select"
                          className="rounded-xl border-border"
                        >
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Photographer">
                            📷 Photographer
                          </SelectItem>
                          <SelectItem value="Videographer">
                            🎬 Videographer
                          </SelectItem>
                          <SelectItem value="Graphic Designer">
                            🎨 Graphic Designer
                          </SelectItem>
                          <SelectItem value="Model">💃 Model</SelectItem>
                          <SelectItem value="Media Professional">
                            📡 Media Professional
                          </SelectItem>
                          <SelectItem value="Creative Agency">
                            🏢 Creative Agency
                          </SelectItem>
                          <SelectItem value="Other">✨ Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {formError && (
                    <div
                      data-ocid="contact.error_state"
                      className="mt-4 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20 text-sm text-destructive font-medium"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="mt-6">
                    <GradientButton
                      type="submit"
                      disabled={isPending}
                      className="w-full justify-center"
                      size="lg"
                      data-ocid="contact.submit_button"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Joining...
                        </>
                      ) : (
                        <>
                          Join the Network
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </GradientButton>
                  </div>

                  <p className="mt-4 text-xs text-center text-muted-foreground">
                    By joining, you agree to our{" "}
                    <button
                      type="button"
                      className="text-brand-purple hover:underline"
                    >
                      Terms of Service
                    </button>{" "}
                    and{" "}
                    <button
                      type="button"
                      className="text-brand-purple hover:underline"
                    >
                      Privacy Policy
                    </button>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────
   Footer
────────────────────────────────────────── */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      data-ocid="footer.section"
      className="bg-brand-charcoal text-white py-12"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <img
              src="/assets/uploads/image-1.png"
              alt="Collabrary"
              className="h-10 w-auto"
            />
            <p className="text-sm text-white/60 font-medium tracking-wider">
              Connect • Collaborate • Grow
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-white/60">
            <button
              type="button"
              className="hover:text-white transition-colors hover:text-brand-pink"
            >
              Privacy Policy
            </button>
            <span className="text-white/20">|</span>
            <button
              type="button"
              className="hover:text-white transition-colors hover:text-brand-pink"
            >
              Terms of Service
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-sm text-white/50">
            © {currentYear} Collabrary. All rights reserved.
          </p>
          <p className="text-sm text-white/40">
            Built with{" "}
            <span
              className="font-semibold"
              style={{
                background: "var(--gradient-brand)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              ♥
            </span>{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────
   Root App
────────────────────────────────────────── */
export default function App() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-background font-body">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CommunitySection />
        <HowItWorksSection />
        <BenefitsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
