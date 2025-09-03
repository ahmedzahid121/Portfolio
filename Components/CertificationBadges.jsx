import React from 'react';
import { Award } from 'lucide-react';

const CertificationBadges = () => {
  const certifications = [
    {
      name: "AWS Solutions Architect – Associate",
      provider: "AWS",
      color: "from-orange-500 to-orange-600"
    },
    {
      name: "AWS Developer – Associate", 
      provider: "AWS",
      color: "from-orange-500 to-orange-600"
    },
    {
      name: "Microsoft AZ-104 Administrator",
      provider: "Microsoft",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Microsoft MS-102",
      provider: "Microsoft", 
      color: "from-blue-500 to-blue-600"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Award className="w-6 h-6 text-yellow-400" />
        <h3 className="text-2xl font-bold text-white">Certifications</h3>
      </div>
      
      <div className="grid sm:grid-cols-2 gap-4">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-start gap-3">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${cert.color} mt-1.5 flex-shrink-0`} />
              <div>
                <h4 className="font-semibold text-white text-sm leading-tight">
                  {cert.name}
                </h4>
                <p className="text-gray-400 text-xs mt-1">{cert.provider}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CertificationBadges;