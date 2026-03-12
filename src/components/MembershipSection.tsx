import { Check } from "lucide-react";

const plans = [
  {
    name: "Daily Pass",
    price: "₹200",
    period: "per day",
    features: ["Full Gym Access", "Locker & Shower", "Basic Equipment"],
    popular: false,
  },
  {
    name: "Monthly",
    price: "₹2,500",
    period: "per month",
    features: [
      "Full Gym Access",
      "Swimming Pool",
      "CrossFit & Zumba",
      "Shower & Sauna",
      "Trainer Guidance",
    ],
    popular: true,
  },
  {
    name: "Quarterly",
    price: "₹6,500",
    period: "3 months",
    features: [
      "Everything in Monthly",
      "Personal Training (4 sessions)",
      "Diet Consultation",
      "Priority Booking",
    ],
    popular: false,
  },
  {
    name: "Annual",
    price: "₹20,000",
    period: "per year",
    features: [
      "Everything in Quarterly",
      "Unlimited Personal Training",
      "Physiotherapy Sessions",
      "Guest Passes (12/yr)",
      "Best Value",
    ],
    popular: false,
  },
];

const MembershipSection = () => {
  return (
    <section id="membership" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Membership Plans
          </p>
          <h2 className="font-display text-4xl md:text-6xl">
            CHOOSE YOUR <span className="text-gradient">PLAN</span>
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-lg mx-auto">
            Starting at just ₹200. Contact us for the latest pricing and exclusive offers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-lg p-6 border transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "bg-gradient-card border-primary shadow-glow"
                  : "bg-gradient-card border-border shadow-card hover:border-primary/30"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-accent text-primary-foreground text-xs font-body font-bold uppercase px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-2xl text-foreground mt-2">{plan.name}</h3>
              <div className="mt-4 mb-6">
                <span className="font-display text-4xl text-gradient">{plan.price}</span>
                <span className="font-body text-muted-foreground text-sm ml-2">/ {plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 font-body text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="tel:+919035147018"
                className={`block text-center py-3 rounded-md font-body font-semibold transition-all ${
                  plan.popular
                    ? "bg-gradient-accent text-primary-foreground hover:opacity-90"
                    : "border border-primary/50 text-primary hover:bg-primary/10"
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;
