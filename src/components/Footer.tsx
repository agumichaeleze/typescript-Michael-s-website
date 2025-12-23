import {
  ArrowUp,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/pami-logo.webp";

function Footer() {
  return (
    <footer className="bg-[hsl(var(--color-bg))] text-base border-t border-color relative">
      <div className="container py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="space-y-4">
          <img src={logo} alt="Michael School Logo" className="w-12 h-12" />
          <h3 className="text-xl font-bold">
            Michael School of Computing
          </h3>
          <p className="text-sm text-muted leading-relaxed">
            Empowering students through modern technology education and
            professional training.
          </p>
        </div>

        {/* Address */}
        <div className="space-y-4">
          <h4 className="font-semibold text-lg">Our Location</h4>
          <div className="space-y-3 text-sm text-muted">
            <div className="flex items-start gap-2">
              <MapPin size={18} />
              <span>
                No 72B Port Harcourt Express Way, Abayi Aba, Abia State
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>+234 7035 0977 57</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <span>info@michaelschool.com</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="font-semibold text-lg">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {[
              { label: "Home", to: "/" },
              { label: "Courses", to: "/courses" },
              { label: "Specialized Training", to: "/specialized-training" },
              { label: "Admission", to: "/admission" },
              { label: "About Us", to: "/about" },
              { label: "Contact", to: "/contact" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="transition-colors hover:text-primary-hover"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div className="space-y-4">
          <h4 className="font-semibold text-lg">Connect With Us</h4>
          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  p-3 rounded-full
                  bg-[hsl(var(--color-bg))]
                  text-base
                  shadow
                  hover:bg-[hsl(var(--color-primary))]
                  hover:text-primary-foreground
                  transition-all duration-300
                "
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-color">
        <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
          <p>
            &copy; {new Date().getFullYear()} Michael School. All rights reserved.
          </p>
          <p>
            Designed by{" "}
            <span className="font-semibold text-primary">
              King Michael Designs
            </span>
          </p>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="
          fixed bottom-6 right-6 z-50
          p-3 rounded-full
          bg-primary
          text-primary-foreground
          shadow-lg
          hover:bg-[hsl(var(--color-primary-hover))]
          transition transform hover:scale-110
        "
        aria-label="Scroll to top"
      >
        <ArrowUp />
      </button>
    </footer>
  );
}

export default Footer;
