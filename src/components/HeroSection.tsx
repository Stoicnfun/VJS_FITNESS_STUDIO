import { Phone, MapPin, MessageCircle } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="VJS Fitness Club gym interior"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center py-20">
        <div className="animate-fade-in-up">
          <p className="font-body text-primary font-semibold uppercase tracking-[0.3em] text-sm md:text-base mb-4">
            Since 2017 • Balewadi Baner, Pune
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mb-4">
            VJS FITNESS CLUB
          </h1>
          <p className="font-display text-2xl sm:text-3xl md:text-4xl text-gradient mb-6">
            & SWIMMING POOL
          </p>
          <p className="font-body text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10">
            Transform your body, elevate your mind. Premium gym, Olympic pool, CrossFit, Zumba & more — all under one roof.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#membership"
              className="bg-gradient-accent px-8 py-4 rounded-md font-body font-bold text-lg text-primary-foreground hover:opacity-90 transition-opacity shadow-glow animate-pulse-glow"
            >
              Join Now — Starting ₹200
            </a>
            <a
              href="tel:+919035147018"
              className="flex items-center gap-2 border border-primary/50 bg-primary/10 px-8 py-4 rounded-md font-body font-semibold text-foreground hover:bg-primary/20 transition-colors"
            >
              <Phone className="w-5 h-5 text-primary" />
              Call Now
            </a>
            <a
              href="https://maps.google.com/?q=VJS+Fitness+Club+Swimming+Pool+Balewadi+Baner+Pune"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-border bg-secondary/50 px-8 py-4 rounded-md font-body font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              <MapPin className="w-5 h-5 text-primary" />
              Get Directions
            </a>
          </div>

          {/* Highlights */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-foreground/60 font-body text-sm uppercase tracking-wider">
            <span>🏋️ Gym Training</span>
            <span className="hidden sm:inline text-border">|</span>
            <span>🏊 Swimming Pool</span>
            <span className="hidden sm:inline text-border">|</span>
            <span>🔥 CrossFit</span>
            <span className="hidden sm:inline text-border">|</span>
            <span>💃 Zumba</span>
            <span className="hidden sm:inline text-border">|</span>
            <span>🧖 Sauna</span>
          </div>
        </div>
      </div>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/919035147018?text=Hi%2C%20I%27m%20interested%20in%20joining%20VJS%20Fitness%20Club"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-primary-foreground" />
      </a>
    </section>
  );
};

export default HeroSection;
