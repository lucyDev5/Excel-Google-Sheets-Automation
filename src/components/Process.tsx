import React from 'react';
import { MessageSquare, Search, Code, Rocket, Users, CheckCircle } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Discovery Call",
      description: "We analyze your current processes, pain points, and automation opportunities in a detailed consultation.",
      duration: "30-60 min",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Analysis & Planning",
      description: "Comprehensive review of your data workflows with a custom automation strategy and implementation roadmap.",
      duration: "1-2 days",
      image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Development",
      description: "Expert development of automated solutions, templates, and optimizations tailored to your specific needs.",
      duration: "3-7 days",
      image: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Testing & Deployment",
      description: "Thorough testing with your real data, followed by smooth deployment and integration into your workflow.",
      duration: "1-2 days",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Training & Support",
      description: "Comprehensive training for your team plus ongoing support to ensure maximum adoption and success.",
      duration: "Ongoing",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ];

  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-tr from-indigo-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Proven Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A systematic approach that ensures your automation project delivers maximum value 
            with minimal disruption to your current operations.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Timeline */}
          <div className="hidden md:block absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 rounded-full"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Mobile Timeline */}
                {index < steps.length - 1 && (
                  <div className="md:hidden absolute left-8 top-20 w-1 h-32 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
                )}
                
                <div className="text-center group">
                  {/* Step Image */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                      <img 
                        src={step.image} 
                        alt={step.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg z-10">
                      {step.icon}
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-2 px-4 inline-block mb-4">
                    <span className="text-sm font-semibold text-blue-600">{step.duration}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  
                  {/* Step number */}
                  <div className="mt-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-sm font-bold text-gray-600">{index + 1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl leading-relaxed">
                Transform your data workflows with expert automation. Schedule a free consultation 
                to discuss your specific needs and get a custom solution proposal.
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Free 30-minute consultation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Custom automation proposal</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">No obligation or commitment</span>
                </div>
              </div>

              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                Schedule Free Consultation
              </button>
            </div>

            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Consultation meeting"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold text-gray-700">Available Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;