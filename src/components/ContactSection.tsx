import { useState } from "react";
import { Phone, MapPin, Clock, Send } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-3">
            Contact Us
          </p>
          <h2 className="font-display text-4xl md:text-6xl">
            GET IN <span className="text-gradient">TOUCH</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info + Map */}
          <div>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="font-display text-lg text-foreground">Address</h3>
                  <p className="font-body text-foreground/70 text-sm">
                    Survey No 49, VJS Fitness Club and Swimming Pool,<br />
                    Near F Residancy, Beside Rohan Ekam,<br />
                    Balewadi-Baner, Pune - 411045, Maharashtra
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="font-display text-lg text-foreground">Phone</h3>
                  <a
                    href="tel:+919035147018"
                    className="font-body text-primary hover:underline"
                  >
                    +91 90351 47018
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="font-display text-lg text-foreground">Timings</h3>
                  <p className="font-body text-foreground/70 text-sm">
                    Monday – Sunday: 6:00 AM – 10:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-lg overflow-hidden border border-border shadow-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.0!2d73.77!3d18.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sVJS+Fitness+Club+Balewadi+Baner+Pune!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="VJS Fitness Club location map"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="bg-gradient-card border border-border rounded-lg p-8 shadow-card">
            <h3 className="font-display text-2xl text-foreground mb-2">Enquire Now</h3>
            <p className="font-body text-muted-foreground text-sm mb-6">
              Fill out the form and we'll get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="text-center py-12">
                <p className="font-display text-2xl text-primary">Thank You!</p>
                <p className="font-body text-foreground/70 mt-2">
                  We'll contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="font-body text-sm text-foreground/80 mb-1 block">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-background border border-border rounded-md px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-foreground/80 mb-1 block">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-background border border-border rounded-md px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-foreground/80 mb-1 block">Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-background border border-border rounded-md px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="I'm interested in gym membership..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-accent text-primary-foreground py-3 rounded-md font-body font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
