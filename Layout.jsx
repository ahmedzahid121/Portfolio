import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./utils";
import { Github, Linkedin, Mail, Shield } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-xl bg-black/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to={createPageUrl("Home")}
              className="text-xl font-bold tracking-tight hover:text-orange-400 transition-colors"
            >
              Ahmed Zahid
            </Link>
            <div className="flex items-center gap-8">
              <Link
                to={createPageUrl("Home")}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  location.pathname === createPageUrl("Home") 
                    ? "text-white border-b border-orange-400" 
                    : "text-gray-300"
                }`}
              >
                Home
              </Link>
              <Link
                to={createPageUrl("Projects")}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  location.pathname === createPageUrl("Projects")
                    ? "text-white border-b border-orange-400"
                    : "text-gray-300"
                }`}
              >
                Projects
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-6">
              <a
                href="https://www.linkedin.com/in/your-handle"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/your-handle"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://tryhackme.com/p/your-handle"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <Shield className="w-5 h-5" />
              </a>
              <a
                href="mailto:zahidsammy95@gmail.com"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <div className="text-center text-gray-400 text-sm">
              <p className="mb-1">Ahmed Zahid Akhundzada</p>
              <p>Melbourne, Australia</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}