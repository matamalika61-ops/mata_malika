import { Mail, Phone, MapPin } from "lucide-react";
import { Brand, sections } from "./Brand";

const Footer = () => {
  return (
    <footer id="contact" className="bg-white border-t text-neutral-900">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <a href="#home"><Brand /></a>
            <p className="text-neutral-600 leading-relaxed">
              Mata Malika Energy Multiple Private Limited
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-neutral-900">Quick Links</h4>
            <ul className="space-y-2">
              {sections.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.path}
                    className="text-neutral-600 hover:text-neutral-900 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Details
            </h4>
            <ul className="space-y-2 text-neutral-600">
              <li>Seti River</li>
              <li>Peaking run-of-river</li>
              <li>72 MW capacity</li>
              <li>132 kV grid connection</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-neutral-900">
              Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-neutral-900">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-neutral-900 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-neutral-600">
                    Thalara, Bajhang District, Nepal
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-neutral-900" />
                <a href="tel:+9779851089120">+977 9851089120</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-neutral-900" />
                <a className="break-all" href="mailto:matamalika61@gmail.com">matamalika61@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-200 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-center items-center">
            <p className="text-neutral-600 text-sm">
              © {new Date().getFullYear()} Mata Malika Energy Multiple Private Limited. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
