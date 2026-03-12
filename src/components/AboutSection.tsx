import { Award, Users, Dumbbell, Clock } from "lucide-react";
import poolImg from "@/assets/pool.jpg";

const stats = [
  { icon: Clock, label: "Years of Excellence", value: "9+" },
  { icon: Users, label: "Happy Members", value: "5000+" },
  { icon: Dumbbell, label: "Equipment Pieces", value: "200+" },
  { icon: Award, label: "Rating on Justdial", value: "4.3★" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            About Us
          </p>
          <h2 className="font-display text-4xl md:text-6xl">
            MORE THAN JUST A <span className="text-gradient">GYM</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-body text-foreground/70 text-lg leading-relaxed mb-6">
              Established in 2017, <strong className="text-foreground">VJS Fitness Club and Swimming Pool</strong> has
              been Balewadi Baner's premier destination for fitness enthusiasts. Located near F Residancy, beside
              Rohan Ekam, we offer a world-class unisex facility that caters to all fitness levels.
            </p>
            <p className="font-body text-foreground/70 text-lg leading-relaxed mb-6">
              Our state-of-the-art facility features a fully equipped gym with strength training equipment,
              a pristine swimming pool, CrossFit zone, Zumba studio, and sauna. Our certified trainers
              are dedicated to helping you achieve your fitness goals with personalized attention.
            </p>
            <p className="font-body text-foreground/70 text-lg leading-relaxed">
              From physiotherapy to kettlebell training, tyres and ropes workout to body care — we provide
              a holistic fitness experience that goes beyond the ordinary.
            </p>
          </div>

          <div className="relative">
            <img
              src={poolImg}
              alt="VJS Fitness Club swimming pool"
              className="rounded-lg shadow-card w-full"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-6 bg-gradient-accent p-6 rounded-lg shadow-glow">
              <p className="font-display text-3xl text-primary-foreground">EST. 2017</p>
              <p className="font-body text-sm text-primary-foreground/80">Balewadi Baner, Pune</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gradient-card border border-border rounded-lg p-6 text-center shadow-card"
            >
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="font-display text-3xl md:text-4xl text-foreground">{stat.value}</p>
              <p className="font-body text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
