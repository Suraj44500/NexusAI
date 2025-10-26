import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#121212] border-t border-[#00CFFF]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="https://cdn.dribbble.com/userupload/22264400/file/original-545d354295bd15136a6b99db32a20c02.gif"
                alt=""
                style={{ height: "40px", width: "40px", borderRadius: "50%" }}
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent">
                NexusAI
              </span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Transform your workflow with AI-powered automation. Built for the
              future, available today.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-[#1F1F1F] rounded-lg border border-[#00CFFF]/20 hover:border-[#00CFFF] hover:bg-[#00CFFF]/10 transition-all duration-300 group"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-[#00CFFF] transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-[#1F1F1F] rounded-lg border border-[#00CFFF]/20 hover:border-[#00CFFF] hover:bg-[#00CFFF]/10 transition-all duration-300 group"
              >
                <Github className="w-5 h-5 text-gray-400 group-hover:text-[#00CFFF] transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-[#1F1F1F] rounded-lg border border-[#00CFFF]/20 hover:border-[#00CFFF] hover:bg-[#00CFFF]/10 transition-all duration-300 group"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-[#00CFFF] transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-[#1F1F1F] rounded-lg border border-[#00CFFF]/20 hover:border-[#00CFFF] hover:bg-[#00CFFF]/10 transition-all duration-300 group"
              >
                <Mail className="w-5 h-5 text-gray-400 group-hover:text-[#00CFFF] transition-colors" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/features"
                  className="text-gray-400 hover:text-[#00CFFF] transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/use-cases"
                  className="text-gray-400 hover:text-[#00CFFF] transition-colors"
                >
                  Use Cases
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-gray-400 hover:text-[#00CFFF] transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/resources"
                  className="text-gray-400 hover:text-[#00CFFF] transition-colors"
                >
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-[#00CFFF] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-gray-400 hover:text-[#00CFFF] transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/testimonials"
                  className="text-gray-400 hover:text-[#00CFFF] transition-colors"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-[#00CFFF] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#00CFFF]/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 NexusAI. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a
              href="#"
              className="text-gray-400 hover:text-[#00CFFF] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#00CFFF] transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#00CFFF] transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
