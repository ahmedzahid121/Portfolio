import React from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';

const ProjectCard = ({ 
  title, 
  summary, 
  quickFacts, 
  buttons, 
  disclaimer,
  accent = "orange" 
}) => {
  const accentColors = {
    orange: {
      gradient: "from-orange-500 to-orange-600",
      hover: "from-orange-600 to-orange-700",
      shadow: "shadow-orange-500/25",
      border: "border-orange-500/30"
    },
    blue: {
      gradient: "from-blue-500 to-blue-600", 
      hover: "from-blue-600 to-blue-700",
      shadow: "shadow-blue-500/25",
      border: "border-blue-500/30"
    }
  };

  const colors = accentColors[accent];

  return (
    <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl">
      {/* Accent Border */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.gradient} rounded-t-2xl`} />
      
      <div className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="text-gray-300 leading-relaxed">{summary}</p>
        </div>

        {/* Quick Facts */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
            Quick Facts
          </h4>
          <ul className="space-y-2">
            {quickFacts.map((fact, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${colors.gradient} mt-2 flex-shrink-0`} />
                <span className="text-sm">{fact}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-4">
          {buttons.map((button, index) => (
            <button
              key={index}
              onClick={button.onClick}
              disabled={button.disabled}
              className={`
                inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105
                ${index === 0 
                  ? `bg-gradient-to-r ${colors.gradient} hover:${colors.hover} text-white hover:shadow-lg ${colors.shadow}` 
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                }
                ${button.disabled ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {button.label}
              {button.external && <ExternalLink className="w-4 h-4" />}
              {!button.external && index === 0 && <ArrowRight className="w-4 h-4" />}
            </button>
          ))}
        </div>

        {/* Disclaimer */}
        {disclaimer && (
          <p className="text-xs text-gray-500 bg-white/5 p-3 rounded-lg border border-white/5">
            {disclaimer}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;