import React from 'react';
import { Github, Linkedin, Mail, Shield } from 'lucide-react';

const SocialLinks = ({ className = "" }) => {
  const links = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/your-handle",
      icon: Linkedin,
      color: "hover:text-blue-400"
    },
    {
      name: "GitHub", 
      href: "https://github.com/your-handle",
      icon: Github,
      color: "hover:text-gray-300"
    },
    {
      name: "TryHackMe",
      href: "https://tryhackme.com/p/your-handle", 
      icon: Shield,
      color: "hover:text-green-400"
    },
    {
      name: "Email",
      href: "mailto:zahidsammy95@gmail.com",
      icon: Mail,
      color: "hover:text-orange-400"
    }
  ];

  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {links.map((link) => {
        const IconComponent = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            target={link.href.startsWith('mailto:') ? '_self' : '_blank'}
            rel={link.href.startsWith('mailto:') ? '' : 'noopener noreferrer'}
            className={`p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105 ${link.color}`}
            aria-label={link.name}
          >
            <IconComponent className="w-5 h-5" />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
