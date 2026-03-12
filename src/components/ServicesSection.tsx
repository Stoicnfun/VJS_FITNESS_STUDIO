import { Dumbbell, Waves, UserCheck, Flame, Heart, Zap } from "lucide-react";
import gymImg from "@/assets/hero-gym.jpg";
import poolImg from "@/assets/pool.jpg";
import trainingImg from "@/assets/training.jpg";
import cardioImg from "@/assets/cardio.jpg";
import crossfitImg from "@/assets/crossfit.jpg";
import zumbaImg from "@/assets/zumba.jpg";

const services = [
  {
    icon: Dumbbell,
    title: "Gym Training",
    description: "World-class strength training equipment, free weights, and machines for all fitness levels.",
    image: gymImg,
  },
  {
    icon: Waves,
    title: "Swimming Pool",
    description: "Clean, well-maintained swimming pool with shower facilities and professional coaching.",
    image: poolImg,
  },
  {
    icon: UserCheck,
    title: "Personal Training",
    description: "Certified personal trainers to guide you with customized workout plans and nutrition advice.",
    image: trainingImg,
  },
  {
    icon: Flame,
    title: "CrossFit",
    description: "High-intensity functional training with kettlebells, tyres, ropes, and more.",
    image: crossfitImg,
  },
  {
    icon: Heart,
    title: "Cardio Zone",
    description: "State-of-the-art treadmills, ellipticals, and cycling machines for cardiovascular fitness.",
    image: cardioImg,
  },
  {
    icon: Zap,
    title: "Zumba Classes",
    description: "Fun, energetic dance fitness classes to burn calories while enjoying great music.",
    image: zumbaImg,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Our Services
          </p>
          <h2 className="font-display text-4xl md:text-6xl">
            WHAT WE <span className="text-gradient">OFFER</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-lg overflow-hidden shadow-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-background/70 group-hover:bg-background/80 transition-colors" />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <service.icon className="w-10 h-10 text-primary mb-3" />
                <h3 className="font-display text-2xl text-foreground mb-2">{service.title}</h3>
                <p className="font-body text-sm text-foreground/70">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional services */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {["Physiotherapy", "Kettlebell Training", "Sauna", "Body Care", "Weight Loss Programs", "Shower Facility"].map(
            (s) => (
              <span
                key={s}
                className="font-body text-sm bg-card border border-border rounded-full px-5 py-2 text-muted-foreground"
              >
                {s}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
