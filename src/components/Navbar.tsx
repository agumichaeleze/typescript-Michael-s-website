import { Link } from "react-router-dom";
import { Menu, X , Sun, Moon} from "lucide-react";
import { useState } from "react";
import logo from "@/assets/pami-logo.webp";
import { useTheme } from "@/context/ThemeProvider";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const {theme, toggleTheme} = useTheme();

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Courses", to: "/courses" },
    { label: "Specialized Training", to: "/specializedtaining" },
    { label: "Admission", to: "/admission" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <nav className="bg-base text-base shadow-md sticky top-0 z-50 transition-colors duration-500">
      <div className="container flex justify-between items-center py-5">

        <div className="flex items-center space-x-3">
            {/* toogle theme */}
          <button
              onClick={toggleTheme}
              className="bg-gray-900 p-2 rounded-full hover:bg-gray-800 transition cursor-pointer"
          >
              {theme === "light" ? <Sun size={20} className="text-yellow-400 hover:rotate-180 duration-500 transition-transform "/> : <Moon size={20} className="hover:rotate-180 duration-500 transition-transform " />}
          </button>

          {/* Logo */}
          <Link to="/">
            <img src={logo} className="w-10 h-10" alt="Pami Logo" />
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-7 items-center font-semibold text-lg">
          {navLinks.map((item) => (
            <Link key={item.label} to={item.to} className="hover:text-[hsl(var(--color-primary-hover))]"
>
              {item.label}
            </Link>
          ))}
        </div>
        

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden cursor-pointer p-2 rounded-md bg-primary text-primary-foreground"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="px-4 py-4 space-y-4 md:hidden font-semibold text-lg border-t border-b">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="block hover:border-[hsl(var(--color-primary-hover))] hover:text-[hsl(var(--color-primary-hover))]"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
