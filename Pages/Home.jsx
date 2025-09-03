import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { ArrowRight, MapPin } from 'lucide-react';
import Hero3D from '../Components/Hero3D';
import SocialLinks from '../Components/SocialLinks';
import CertificationBadges from '../Components/CertificationBadges';

export default function Home() {
  return (
    <>
      {/* SEO Meta Tags */}
      <title>Ahmed Zahid Akhundzada – Cloud & DevSecOps Engineer (Melbourne)</title>
      <meta 
        name="description" 
        content="Cloud & DevSecOps Engineer in Melbourne. Secure AWS & Azure deployments, CI/CD, misconfiguration detection, auto-remediation." 
      />

      <div className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-blue-500/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
            
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                  Ahmed Zahid
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-400">
                    Cloud & DevSecOps Engineer
                  </span>
                </h1>
                
                <div className="flex items-center gap-2 text-gray-300 text-lg">
                  <MapPin className="w-5 h-5" />
                  <span>Melbourne, Australia</span>
                </div>
              </div>

              <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                Experienced IT professional with over 5 years in IT support, cloud, and systems engineering. I specialize in cloud security, automation, and DevOps, leveraging expertise across Azure, AWS, GCP.
              </p>

              {/* Technology Chips */}
              <div className="flex flex-wrap gap-3">
                {['AWS', 'Azure', 'GCP', 'DevSecOps'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium backdrop-blur-sm border border-white/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <Link
                  to={createPageUrl("Projects")}
                  className="group inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 px-8 py-4 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25"
                >
                  View Projects
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Social Links */}
              <SocialLinks className="pt-8" />
            </div>

            {/* Right Column - 3D Hero */}
            <div className="flex items-center justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-blue-500/20 blur-3xl rounded-full" />
                <Hero3D />
              </div>
            </div>
          </div>

          {/* Moved Sections */}
          <div className="mt-24 space-y-16">
            {/* Certifications */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <CertificationBadges />
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <div className="text-center space-y-6">
                <h3 className="text-2xl font-bold text-white">Let's Connect</h3>
                
                <div className="flex flex-col items-center gap-6">
                  <div className="text-gray-300">
                    <p className="text-lg font-medium">Ahmed Zahid Akhundzada</p>
                    <p>Melbourne, Australia</p>
                    <a 
                      href="mailto:zahidsammy95@gmail.com" 
                      className="text-orange-400 hover:text-orange-300 transition-colors"
                    >
                      zahidsammy95@gmail.com
                    </a>
                  </div>
                  
                  <SocialLinks />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
