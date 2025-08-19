import React from 'react';
import { Home, Building2, Car, Truck, TreePine, Sparkles } from 'lucide-react';

interface ServicesProps {
  onNavigate: (section: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const services = [
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Residential Cleaning',
      description: 'House washing, driveway cleaning, deck restoration, and patio power washing for your home.',
      features: ['Soft wash systems', 'Deck restoration', 'Concrete cleaning', 'Window cleaning']
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Commercial Services',
      description: 'Professional building maintenance, parking lot cleaning, and storefront washing.',
      features: ['Building exteriors', 'Parking lots', 'Sidewalks', 'Graffiti removal']
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Fleet Washing',
      description: 'Mobile fleet cleaning services for commercial vehicles and equipment.',
      features: ['Truck washing', 'Equipment cleaning', 'Mobile service', 'Scheduled maintenance']
    },
    {
      icon: <TreePine className="w-8 h-8" />,
      title: 'Outdoor Surfaces',
      description: 'Specialized cleaning for all outdoor surfaces including fences, gazebos, and more.',
      features: ['Fence cleaning', 'Pool areas', 'Gazebos', 'Outdoor furniture']
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Heavy Equipment',
      description: 'Industrial-grade cleaning for construction equipment and machinery.',
      features: ['Construction equipment', 'Industrial machinery', 'Heavy-duty cleaning']
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Specialty Services',
      description: 'Unique cleaning solutions for challenging surfaces and specialized requirements.',
      features: ['Mold removal', 'Stain treatment', 'Eco-friendly options', 'Custom solutions']
    }
  ];

  return (
    <section className="py-20 bg-slate-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.1),transparent_50%)]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Professional Services
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive power washing solutions tailored to meet your specific needs with cutting-edge technology and expert craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 hover:bg-gradient-to-br hover:from-slate-900/70 hover:to-slate-800/70 transition-all duration-300 transform hover:scale-105"
            >
              <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl w-fit mb-6 group-hover:shadow-lg group-hover:shadow-cyan-500/25 transition-all duration-300">
                <div className="text-cyan-400">
                  {service.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button
            onClick={() => onNavigate('submit-project')}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-cyan-500/25 transform hover:scale-105 transition-all duration-300"
          >
            Request Service Quote
          </button>
        </div>
      </div>
    </section>
  );
};