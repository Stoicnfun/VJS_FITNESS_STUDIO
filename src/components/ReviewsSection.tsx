import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rahul M.",
    rating: 5,
    text: "Best gym in Balewadi Baner! The trainers are friendly and supportive. Clean facilities and great equipment. Highly recommend VJS Fitness Club.",
  },
  {
    name: "Priya S.",
    rating: 5,
    text: "The swimming pool is clean and well-maintained. Polite and knowledgeable instructors. My kids love the swimming classes here!",
  },
  {
    name: "Amit D.",
    rating: 4,
    text: "Great CrossFit and strength training area. Good value for money with membership starting at just ₹200. The sauna is a bonus!",
  },
  {
    name: "Sneha K.",
    rating: 5,
    text: "I've been coming here for Zumba classes and absolutely love it! The energy is amazing and the instructors make it so much fun.",
  },
  {
    name: "Vikram P.",
    rating: 4,
    text: "Excellent gym with modern equipment. The personal trainers really know their stuff. Good shower facilities too.",
  },
  {
    name: "Anita R.",
    rating: 5,
    text: "One of the best unisex gyms in Pune. As a woman, I feel completely comfortable working out here. Great atmosphere!",
  },
];

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Reviews
          </p>
          <h2 className="font-display text-4xl md:text-6xl">
            WHAT MEMBERS <span className="text-gradient">SAY</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
              <Star className="w-6 h-6 fill-primary/50 text-primary" />
            </div>
            <span className="font-display text-2xl text-foreground">4.3</span>
            <span className="font-body text-muted-foreground">/ 5 (385 ratings on Justdial)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-gradient-card border border-border rounded-lg p-6 shadow-card hover:border-primary/20 transition-colors"
            >
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-body text-foreground/70 text-sm leading-relaxed mb-4">
                "{review.text}"
              </p>
              <p className="font-body font-semibold text-foreground">{review.name}</p>
            </div>
          ))}
        </div>

        {/* Key Insights */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
            <h3 className="font-display text-xl text-primary mb-3">👍 What Members Love</h3>
            <ul className="font-body text-sm text-foreground/70 space-y-2">
              <li>• Friendly and supportive staff</li>
              <li>• Clean and well-maintained pool</li>
              <li>• Polite and knowledgeable instructors</li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-display text-xl text-foreground mb-3">💡 Our Commitment</h3>
            <p className="font-body text-sm text-foreground/70">
              We continuously strive to improve our facilities and services based on member feedback.
              Your satisfaction is our top priority.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
