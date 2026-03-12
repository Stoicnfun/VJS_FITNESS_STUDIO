import { Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-2xl text-gradient mb-3">VJS FITNESS CLUB</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Premium fitness club with gym, swimming pool, CrossFit, Zumba & more.
              Serving Balewadi Baner, Pune since 2017.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-3">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {["Home", "About", "Services", "Gallery", "Membership", "Reviews", "Contact"].map(
                (link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-3">Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:+919035147018"
                className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 90351 47018
              </a>
              <div className="flex items-start gap-2 font-body text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                Near F Residancy, Balewadi-Baner, Pune - 411045
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} VJS Fitness Club and Swimming Pool. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
