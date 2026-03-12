import gymImg from "@/assets/hero-gym.jpg";
import poolImg from "@/assets/pool.jpg";
import trainingImg from "@/assets/training.jpg";
import cardioImg from "@/assets/cardio.jpg";
import crossfitImg from "@/assets/crossfit.jpg";
import zumbaImg from "@/assets/zumba.jpg";

const images = [
  { src: gymImg, alt: "VJS Fitness Club weight training area" },
  { src: poolImg, alt: "VJS swimming pool" },
  { src: trainingImg, alt: "Personal training session" },
  { src: cardioImg, alt: "Cardio training zone" },
  { src: crossfitImg, alt: "CrossFit training area" },
  { src: zumbaImg, alt: "Zumba dance fitness class" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Gallery
          </p>
          <h2 className="font-display text-4xl md:text-6xl">
            OUR <span className="text-gradient">FACILITY</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-lg shadow-card ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors flex items-end">
                <p className="font-body text-sm text-foreground p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
