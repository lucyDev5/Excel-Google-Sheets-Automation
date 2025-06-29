import React, { useState } from 'react';
import { Play, Code, Download, Eye, BarChart, TrendingUp, Users } from 'lucide-react';

const DemoSection = () => {
  const [activeDemo, setActiveDemo] = useState(0);

  const demos = [
    {
      title: "Automated Invoice Processing",
      description: "Watch how our system automatically processes invoices, extracts data, and updates multiple sheets with validation and error checking.",
      features: ["PDF data extraction", "Automatic categorization", "Duplicate detection", "Multi-sheet updates"],
      image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=600",
      demoImage: "https://images.pexels.com/photos/590020/pexels-photo-590020.jpg?auto=compress&cs=tinysrgb&w=800",
      stats: { accuracy: "99.2%", speed: "10x faster", savings: "$2,400/mo" }
    },
    {
      title: "Dynamic Inventory Dashboard",
      description: "Real-time inventory tracking with automated reorder alerts, trend analysis, and interactive visualizations.",
      features: ["Real-time updates", "Automated alerts", "Trend analysis", "Interactive charts"],
      image: "https://images.pexels.com/photos/7947663/pexels-photo-7947663.jpeg?auto=compress&cs=tinysrgb&w=600",
      demoImage: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: { accuracy: "98.7%", speed: "5x faster", savings: "$1,800/mo" }
    },
    {
      title: "Financial Reporting Suite",
      description: "Comprehensive financial reporting with automated calculations, variance analysis, and executive dashboards.",
      features: ["Auto calculations", "Variance analysis", "Executive dashboards", "Export automation"],
      image: "https://images.pexels.com/photos/590020/pexels-photo-590020.jpg?auto=compress&cs=tinysrgb&w=600",
      demoImage: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: { accuracy: "99.8%", speed: "8x faster", savings: "$3,200/mo" }
    }
  ];

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tr from-indigo-600 to-pink-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            See Automation in Action
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore real examples of our automation solutions and see how they can transform 
            your data management workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {demos.map((demo, index) => (
            <div 
              key={index}
              className={`cursor-pointer transition-all duration-300 ${
                activeDemo === index 
                  ? 'transform scale-105 shadow-2xl' 
                  : 'hover:shadow-xl'
              }`}
              onClick={() => setActiveDemo(index)}
            >
              <div className="bg-white rounded-2xl overflow-hidden">
                <div className="relative">
                  <img 
                    src={demo.image} 
                    alt={demo.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-center justify-center">
                    <div className="bg-white/90 w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-blue-600 ml-1" />
                    </div>
                  </div>
                  {activeDemo === index && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                      Active Demo
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{demo.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{demo.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    {demo.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-xs text-gray-700">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-green-50 p-2 rounded-lg">
                      <div className="text-xs font-bold text-green-600">{demo.stats.accuracy}</div>
                      <div className="text-xs text-gray-600">Accuracy</div>
                    </div>
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <div className="text-xs font-bold text-blue-600">{demo.stats.speed}</div>
                      <div className="text-xs text-gray-600">Speed</div>
                    </div>
                    <div className="bg-purple-50 p-2 rounded-lg">
                      <div className="text-xs font-bold text-purple-600">{demo.stats.savings}</div>
                      <div className="text-xs text-gray-600">Savings</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {demos[activeDemo].title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                {demos[activeDemo].description}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {demos[activeDemo].features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 text-gray-700">
                    <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <BarChart className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-600">{demos[activeDemo].stats.accuracy}</div>
                  <div className="text-sm text-gray-600">Accuracy Rate</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-600">{demos[activeDemo].stats.speed}</div>
                  <div className="text-sm text-gray-600">Processing Speed</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-600">{demos[activeDemo].stats.savings}</div>
                  <div className="text-sm text-gray-600">Monthly Savings</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl">
                  <Play className="w-5 h-5" />
                  <span>Watch Live Demo</span>
                </button>
                
                <button className="flex items-center space-x-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full hover:border-blue-600 hover:text-blue-600 transition-colors">
                  <Code className="w-5 h-5" />
                  <span>View Code</span>
                </button>
                
                <button className="flex items-center space-x-2 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full hover:border-blue-600 hover:text-blue-600 transition-colors">
                  <Download className="w-5 h-5" />
                  <span>Download Template</span>
                </button>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-gray-50 to-blue-50 p-8 lg:p-12">
              <div className="relative">
                <img 
                  src={demos[activeDemo].demoImage} 
                  alt={`${demos[activeDemo].title} Demo`}
                  className="rounded-xl shadow-2xl w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                
                {/* Interactive overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg text-center">
                    <Eye className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h4 className="font-bold text-gray-900 mb-2">Interactive Demo</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Click to explore the live demo of {demos[activeDemo].title.toLowerCase()}
                    </p>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors">
                      Launch Demo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;