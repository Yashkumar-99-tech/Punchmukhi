import { Link } from 'react-router';
import { Truck, Package, MapPin, Clock, Shield, Star, Phone, Mail, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PanchMukhiLogo } from './PanchMukhiLogo';
import { motion } from 'motion/react';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-orange-600 to-amber-600 shadow-lg fixed w-full top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
              >
                <PanchMukhiLogo className="w-14 h-14" />
              </motion.div>
              <div>
                <span className="text-2xl text-white tracking-wider block">PANCH MUKHI</span>
                <span className="text-xs text-orange-100">Transport Solutions</span>
              </div>
            </motion.div>
            <div className="hidden md:flex items-center gap-8">
              <motion.a 
                href="#services" 
                className="text-white hover:text-orange-200 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                Services
              </motion.a>
              <motion.a 
                href="#features" 
                className="text-white hover:text-orange-200 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                Features
              </motion.a>
              <motion.a 
                href="#contact" 
                className="text-white hover:text-orange-200 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                Contact
              </motion.a>
              <Link to="/login">
                <motion.button
                  className="bg-white text-orange-600 px-6 py-2.5 rounded-lg hover:bg-orange-50 transition-colors shadow-md"
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Login
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-orange-100 via-amber-100 to-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              className="space-y-8"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div 
                className="inline-block bg-white px-4 py-2 rounded-full shadow-md"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <span className="text-orange-600">🚚 India's Most Trusted Transport Service</span>
              </motion.div>
              <motion.h1 
                className="text-6xl text-gray-900 leading-tight"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Your Gateway to <span className="text-orange-600 block mt-2">Seamless Transport</span>
              </motion.h1>
              <motion.p 
                className="text-xl text-gray-700 leading-relaxed"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Experience excellence in logistics with PANCH MUKHI - delivering safety, reliability, and speed across the nation.
              </motion.p>
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <motion.button 
                  className="bg-gradient-to-r from-orange-600 to-amber-600 text-white px-10 py-4 rounded-xl hover:from-orange-700 hover:to-amber-700 transition-all duration-200 shadow-xl"
                  whileHover={{ scale: 1.05, y: -5, boxShadow: "0 25px 50px -12px rgba(251, 146, 60, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get a Quote
                </motion.button>
                <motion.button 
                  className="bg-white border-2 border-orange-600 text-orange-600 px-10 py-4 rounded-xl hover:bg-orange-50 transition-all duration-200 shadow-lg"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Track Shipment
                </motion.button>
              </motion.div>
              
              {/* Stats */}
              <motion.div 
                className="grid grid-cols-3 gap-6 pt-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                {[
                  { value: "500+", label: "Daily Deliveries" },
                  { value: "98%", label: "On-Time Rate" },
                  { value: "15+", label: "Years Experience" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg text-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div 
                      className="text-4xl text-orange-600 mb-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-400 rounded-3xl blur-3xl opacity-30"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.4, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758224388408-b060b4e0f2cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFuc3BvcnQlMjB0cnVjayUyMGhpZ2h3YXl8ZW58MXx8fHwxNzc0MTgxMTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Transport truck on highway"
                  className="relative rounded-3xl shadow-2xl w-full h-[550px] object-cover border-8 border-white"
                />
              </motion.div>
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-2xl"
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                whileHover={{ scale: 1.1, rotate: 2 }}
              >
                <div className="flex items-center gap-4">
                  <motion.div 
                    className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  >
                    <Award className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <div className="text-2xl text-gray-900">ISO Certified</div>
                    <div className="text-sm text-gray-600">Quality Assured</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-20"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-block bg-orange-100 px-6 py-2 rounded-full mb-6"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-orange-700">Our Services</span>
            </motion.div>
            <h2 className="text-5xl text-gray-900 mb-6">Complete Transport Solutions</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From full truck loads to express delivery, we handle all your logistics needs with care
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Truck,
                title: "Full Truck Load",
                description: "Dedicated trucks for your large shipments with direct delivery to your destination. Perfect for bulk cargo.",
                gradient: "from-orange-500 to-amber-500"
              },
              {
                icon: Package,
                title: "Part Load Service",
                description: "Cost-effective solution for smaller shipments shared with other cargo. Save money without compromising quality.",
                gradient: "from-amber-500 to-orange-500"
              },
              {
                icon: MapPin,
                title: "Express Delivery",
                description: "Fast and reliable express delivery services for time-sensitive shipments. Guaranteed same-day or next-day delivery.",
                gradient: "from-orange-600 to-amber-600"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-3xl p-10 border-2 border-orange-100"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ 
                  y: -10, 
                  boxShadow: "0 25px 50px -12px rgba(251, 146, 60, 0.25)",
                  scale: 1.02
                }}
              >
                <motion.div 
                  className={`w-20 h-20 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-8 shadow-lg`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <motion.a 
                  href="#" 
                  className="text-orange-600 hover:text-orange-700 inline-flex items-center gap-2"
                  whileHover={{ x: 10 }}
                >
                  Learn More →
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gradient-to-br from-orange-100 via-amber-100 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              className="relative"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-3xl blur-3xl opacity-30"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.4, 0.3]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                whileHover={{ scale: 1.02, rotate: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjB3YXJlaG91c2V8ZW58MXx8fHwxNzc0MTgxMTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Logistics warehouse"
                  className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover border-8 border-white"
                />
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="space-y-8"
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="inline-block bg-orange-100 px-6 py-2 rounded-full"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-orange-700">Why Choose Us</span>
              </motion.div>
              <h2 className="text-5xl text-gray-900 leading-tight">
                Excellence in Every Mile
              </h2>
              <p className="text-xl text-gray-600">
                We don't just move cargo - we deliver peace of mind with every shipment.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    icon: Clock,
                    title: "On-Time Delivery Guaranteed",
                    description: "98% on-time delivery rate with real-time GPS tracking and instant updates on your shipment status."
                  },
                  {
                    icon: Shield,
                    title: "100% Secure Transport",
                    description: "Full insurance coverage, tamper-proof packaging, and secure handling protocols for all shipments."
                  },
                  {
                    icon: Star,
                    title: "5-Star Customer Service",
                    description: "4.9/5 rating with 24/7 customer support and thousands of happy customers across India."
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-lg"
                    initial={{ x: 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    whileHover={{ 
                      scale: 1.03,
                      boxShadow: "0 20px 25px -5px rgba(251, 146, 60, 0.1)"
                    }}
                  >
                    <motion.div 
                      className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className="w-8 h-8 text-orange-600" />
                    </motion.div>
                    <div>
                      <h4 className="text-xl text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center space-y-8"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-5xl text-white leading-tight"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Ready to Experience the Best?
            </motion.h2>
            <motion.p 
              className="text-2xl text-orange-100 max-w-3xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Join thousands of satisfied customers who trust PANCH MUKHI for their transport needs
            </motion.p>
            <motion.div 
              className="flex flex-wrap gap-6 justify-center pt-4"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.button 
                className="bg-white text-orange-600 px-12 py-5 rounded-xl text-lg"
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.5)" 
                }}
                whileTap={{ scale: 0.95 }}
              >
                Request Free Quote
              </motion.button>
              <motion.button 
                className="border-3 border-white text-white px-12 py-5 rounded-xl text-lg"
                whileHover={{ 
                  scale: 1.05, 
                  y: -5,
                  backgroundColor: "rgba(255, 255, 255, 0.1)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Call Us Now
              </motion.button>
            </motion.div>
            
            {/* Contact Info */}
            <motion.div 
              className="flex flex-wrap justify-center gap-12 pt-8"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {[
                { icon: Phone, label: "Call Us", value: "+918102348367" },
                { icon: Mail, label: "Email Us", value: "info@panchmukhi.com" }
              ].map((contact, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center gap-3 text-white"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <contact.icon className="w-6 h-6" />
                  </motion.div>
                  <div className="text-left">
                    <div className="text-sm text-orange-100">{contact.label}</div>
                    <div className="text-lg">{contact.value}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid md:grid-cols-4 gap-12 mb-12"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <motion.div 
                className="flex items-center gap-3 mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <PanchMukhiLogo className="w-12 h-12" />
                <span className="text-2xl">PANCH MUKHI</span>
              </motion.div>
              <p className="text-gray-400 leading-relaxed">
                Your trusted transport partner for reliable, safe, and timely nationwide delivery services since 2011.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg mb-6 text-orange-400">Services</h4>
              <ul className="space-y-3 text-gray-400">
                {["Full Truck Load", "Part Load Service", "Express Delivery", "Warehousing"].map((item, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5, color: "#ffffff" }}
                    transition={{ duration: 0.2 }}
                  >
                    <a href="#" className="inline-block">
                      {item}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg mb-6 text-orange-400">Company</h4>
              <ul className="space-y-3 text-gray-400">
                {["About Us", "Our Team", "Careers", "Contact"].map((item, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5, color: "#ffffff" }}
                    transition={{ duration: 0.2 }}
                  >
                    <a href="#" className="inline-block">
                      {item}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg mb-6 text-orange-400">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                  <span>.rituraj5665@gmail.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                  <span>+918102348367</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                  <span>24/7 Support Available</span>
                </li>
              </ul>
            </div>
          </motion.div>
          
          <motion.div 
            className="border-t border-gray-700 pt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-gray-400">
              &copy; 2026 PANCH MUKHI Transport. All rights reserved. | 
              <a href="#" className="text-orange-400 hover:text-orange-300 ml-2">Privacy Policy</a> | 
              <a href="#" className="text-orange-400 hover:text-orange-300 ml-2">Terms of Service</a>
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
