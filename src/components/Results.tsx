import React from 'react';
import { Star, Quote, TrendingUp, Users, Clock, Award } from 'lucide-react';

const Results = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Finance Director",
      company: "TechCorp Inc.",
      content: "Our monthly reporting process went from 3 days to 30 minutes. The automated templates and dashboards have transformed how we handle financial data.",
      rating: 5,
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
      companyLogo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      name: "Michael Chen",
      role: "Operations Manager",
      company: "Manufacturing Pro",
      content: "The inventory automation system has eliminated 95% of our data entry errors and saved us 20 hours per week. ROI was immediate.",
      rating: 5,
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      companyLogo: "https://images.pexels.com/photos/7947663/pexels-photo-7947663.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      name: "Emily Rodriguez",
      role: "Project Manager",
      company: "Consulting Group",
      content: "The custom project tracking templates and automated reporting have improved our team's productivity by 40%. Excellent training and support too.",
      rating: 5,
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150",
      companyLogo: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=100"
    }
  ];

  const stats = [
    { 
      number: "95%", 
      label: "Average Time Savings", 
      color: "text-blue-600",
      icon: <Clock className="w-8 h-8" />,
      bgColor: "bg-blue-50"
    },
    { 
      number: "500+", 
      label: "Projects Completed", 
      color: "text-green-600",
      icon: <Users className="w-8 h-8" />,
      bgColor: "bg-green-50"
    },
    { 
      number: "98%", 
      label: "Client Satisfaction", 
      color: "text-purple-600",
      icon: <Award className="w-8 h-8" />,
      bgColor: "bg-purple-50"
    },
    { 
      number: "24hr", 
      label: "Average Response Time", 
      color: "text-orange-600",
      icon: <TrendingUp className="w-8 h-8" />,
      bgColor: "bg-orange-50"
    }
  ];

  return (
    <section id="results" className="py-20 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-tr from-indigo-600 to-pink-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Proven Results & Happy Clients
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See why hundreds of businesses trust us with their most critical data workflows 
            and automation needs.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`${stat.bgColor} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <div className={stat.color}>
                  {stat.icon}
                </div>
              </div>
              <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2 relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                <Quote className="w-full h-full text-blue-600" />
              </div>
              
              <div className="relative">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                
                <div className="relative mb-6">
                  <Quote className="w-8 h-8 text-blue-600/20 absolute -top-2 -left-2" />
                  <p className="text-gray-700 leading-relaxed italic pl-6 text-lg">
                    "{testimonial.content}"
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover shadow-lg"
                    />
                    <div>
                      <div className="font-bold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                      <div className="text-sm text-blue-600 font-medium">{testimonial.company}</div>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg overflow-hidden opacity-60">
                    <img 
                      src={testimonial.companyLogo} 
                      alt={`${testimonial.company} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Success Stories Gallery */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Success Stories Gallery</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative group cursor-pointer">
              <img 
                src="https://images.pexels.com/photos/590020/pexels-photo-590020.jpg?auto=compress&cs=tinysrgb&w=300" 
                alt="Financial Dashboard"
                className="w-full h-32 object-cover rounded-xl group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-3">
                <span className="text-white text-sm font-semibold">Financial Dashboard</span>
              </div>
            </div>
            <div className="relative group cursor-pointer">
              <img 
                src="https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=300" 
                alt="Inventory System"
                className="w-full h-32 object-cover rounded-xl group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-3">
                <span className="text-white text-sm font-semibold">Inventory System</span>
              </div>
            </div>
            <div className="relative group cursor-pointer">
              <img 
                src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=300" 
                alt="Project Tracker"
                className="w-full h-32 object-cover rounded-xl group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-3">
                <span className="text-white text-sm font-semibold">Project Tracker</span>
              </div>
            </div>
            <div className="relative group cursor-pointer">
              <img 
                src="https://images.pexels.com/photos/7947663/pexels-photo-7947663.jpeg?auto=compress&cs=tinysrgb&w=300" 
                alt="Sales Analytics"
                className="w-full h-32 object-cover rounded-xl group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl flex items-end p-3">
                <span className="text-white text-sm font-semibold">Sales Analytics</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
            }}></div>
          </div>

          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
              Let's discuss how we can transform your data workflows and create automation 
              solutions that deliver measurable results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105">
                Get Free Consultation
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                View More Case Studies
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;