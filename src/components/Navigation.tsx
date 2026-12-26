import React, { useState, useEffect } from "react";
import { sections, Brand } from "./Brand";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";


const Navigation = () => {

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const current = sections.filter(({path}) => (document.querySelector(path)?.getBoundingClientRect().top ?? Infinity) <= 100);
      setActive(current.at(-1)?.path ?? "#home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-4"
          : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex text-neutral-900" onClick={() => setIsMobileMenuOpen(false)}><Brand /></a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
            {sections.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  active === item.path
                    ? "text-neutral-900 border-b-2 border-neutral-900 pb-1"
                    : "text-gray-700 hover:text-neutral-900"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button
              asChild
              className="bg-white border border-neutral-300 shadow-sm hover:bg-neutral-100 text-neutral-900 font-semibold px-6 py-2 rounded-lg transition-all duration-200 hover:shadow-lg"
            >
              <a href="#contact">Contact Us</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            aria-label="Toggle navigation"
            aria-expanded={isMobileMenuOpen}
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              {sections.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    active === item.path
                      ? "text-neutral-900"
                      : "text-gray-700 hover:text-neutral-900"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button asChild
                className="bg-white border border-neutral-300 shadow-sm hover:bg-neutral-100 text-neutral-900 font-semibold w-full mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
