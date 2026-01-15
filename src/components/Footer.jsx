import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";
import logo from "../assets/logoblack1.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-48 h-48 rounded-2xl overflow-hidden flex items-center justify-center">
                <img
                  src={logo}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="text-xs text-gray-500 hidden sm:block leading-tight">
                Solutions Digitales pour Commerçants
              </p>
            </Link>
            <p className="text-gray-400 mb-4 max-w-md">
              Nous créons des sites web professionnels et abordables pour les
              commerçants souhaitant développer leur présence en ligne.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/templates"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Templates
                </Link>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Tarifs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href="tel:+2250700713501"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <Phone size={16} />
                <span>+225 07 00 71 35 01</span>
              </a>
              <a
                href="mailto:contact@w-technologie.com"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <Mail size={16} />
                <span>contact@w-technologie.com</span>
              </a>
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin size={16} />
                <span>Abidjan, Côte d'Ivoire</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; 2025{" "}
            <a bla href="https://w-technologie.com/">
              W.Tech
            </a>{" "}
            . a Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
