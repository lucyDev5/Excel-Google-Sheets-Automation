import React from 'react';
import { Zap, FileSpreadsheet, Settings, GraduationCap, Database, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Smart Automation",
      description: "Eliminate repetitive tasks with intelligent workflows, automated data entry, and dynamic formulas that adapt to your needs.",
      features: ["Auto-updating reports", "Data validation", "Workflow triggers", "Email notifications"],
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "from-blue-600 to-indigo-600"
    },
    {
      icon: <FileSpreadsheet className="w-8 h-8" />,
      title: "Custom Templates",
      description: "Professional templates with advanced features like conditional formatting, interactive dashboards, and data visualization.",
      features: ["Dashboard templates", "Financial models", "Project trackers", "Inventory systems"],
      image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "from-green-600 to-emerald-600"
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Optimization",
      description: "Transform slow, complex spreadsheets into fast, efficient solutions that handle large datasets with ease.",
      features: ["Performance tuning", "Formula optimization", "Data structure", "Memory efficiency"],
      image: "https://images.pexels.com/photos/7947663/pexels-photo-7947663.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "from-purple-600 to-violet-600"
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Training & Support",
      description: "Comprehensive training programs and ongoing support to ensure your team maximizes their productivity.",
      features: ["Live workshops", "Video tutorials", "Best practices", "Ongoing support"],
      image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "from-orange-600 to-red-600"
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Data Integration",
      description: "Connect your spreadsheets to external data sources, APIs, and databases for real-time information flow.",
      features: ["API connections", "Database linking", "Real-time sync", "Multi-source data"],
      image: "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "from-teal-600 to-cyan-600"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security & Compliance",
      description: "Implement proper data protection, access controls, and compliance measures for sensitive information.",
      features: ["Access controls", "Data encryption", "Audit trails", "Compliance checks"],
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "from-slate-600 to-gray-600"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete Spreadsheet Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From simple automation to complex data management systems, we provide end-to-end solutions 
            that transform how you work with data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className={`absolute top-4 left-4 bg-gradient-to-r ${service.color} w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg`}>
                  {service.icon}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;