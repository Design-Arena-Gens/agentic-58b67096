"use client";

import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AA</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">Aayam Arts</h3>
                <p className="text-xs text-gray-400">3D Visualization Experts</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Transforming architectural visions into stunning 3D reality with cutting-edge visualization technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-sm hover:text-primary-400 transition-colors">
                  3D Walkthrough
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm hover:text-primary-400 transition-colors">
                  3D Blueprint & Floor Plans
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm hover:text-primary-400 transition-colors">
                  Building Elevation
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm hover:text-primary-400 transition-colors">
                  VR Demo Experience
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm hover:text-primary-400 transition-colors">
                  3D Printing Services
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm hover:text-primary-400 transition-colors">
                  Complete Solutions
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-sm hover:text-primary-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-sm hover:text-primary-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-sm hover:text-primary-400 transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#process" className="text-sm hover:text-primary-400 transition-colors">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm hover:text-primary-400 transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-primary-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-primary-500 flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <p>123 Design Street</p>
                  <p>Creative District, CD 12345</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={20} className="text-primary-500 flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <a href="tel:+1234567890" className="hover:text-primary-400 transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={20} className="text-primary-500 flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <a href="mailto:info@aayamarts.com" className="hover:text-primary-400 transition-colors">
                    info@aayamarts.com
                  </a>
                </div>
              </li>
            </ul>

            {/* CTA Button */}
            <a
              href="#contact"
              className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Get Started Today
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © {currentYear} Aayam Arts. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
