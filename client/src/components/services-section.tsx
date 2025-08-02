import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, bounceIn, rotateIn, pulseScale } from "../lib/animations";
import { Scissors, User, Users, Baby, Droplets } from "lucide-react";
import { Phone } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Adult Haircut",
    description: "Professional precision haircut tailored to your style",
    price: "$30",
    duration: "30 minutes",
  },
  {
    icon: User,
    title: "Beard Trim",
    description: "Expert beard shaping and trimming service",
    price: "$30",
    duration: "30 minutes",
  },
  {
    icon: Scissors,
    title: "Haircut & Beard",
    description: "Complete grooming package for the modern gentleman",
    price: "$45+",
    duration: "45 minutes",
  },
  {
    icon: Baby,
    title: "Kids Cut",
    description: "Fun and comfortable haircuts for children",
    price: "$30+",
    duration: "30 minutes",
  },
  {
    icon: Users,
    title: "Adult + 1 Kid",
    description: "Perfect father and child grooming package",
    price: "$60",
    duration: "1 hour",
  },
  {
    icon: Users,
    title: "Adult + 2 Kids",
    description: "Family grooming package for busy parents",
    price: "$70+",
    duration: "1.5 hours",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-white via-electric-blue/5 to-gray-100 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-r from-electric-blue/20 to-transparent rounded-full"
        animate={{
          scale: [1, 1.5, 1],
          rotate: [0, 360],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-br from-gray-300/30 to-electric-blue/20 rounded-2xl"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 45, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Book with
            <span className="text-gradient"> Joel</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience premium grooming services with our master barber Joel. Each service is crafted with precision and care.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ 
                  y: -15, 
                  scale: 1.08,
                  rotateY: 10,
                  rotateX: 5,
                  boxShadow: "0 25px 50px rgba(59, 130, 246, 0.25)"
                }}
                transition={{ duration: 0.4, type: "spring" }}
                className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-electric-blue/20 hover:border-electric-blue/40"
              >
                <div className="text-center mb-6">
                  <motion.div
                    whileHover={{ 
                      rotate: 360,
                      scale: 1.2,
                      backgroundColor: "rgba(59, 130, 246, 0.3)"
                    }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="w-16 h-16 bg-gradient-to-br from-electric-blue/10 to-electric-blue/20 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <IconComponent className="text-2xl text-electric-blue" size={28} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="text-3xl font-bold text-electric-blue mb-2">{service.price}</div>
                  <p className="text-gray-500">{service.duration}</p>
                </div>
                <motion.a
                  href="https://booksy.com/en-us/618982_exquisite-barber-parlor-joel_barber-shop_28894_albuquerque"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-round bg-electric-blue text-white w-full py-3 text-center font-semibold flex items-center justify-center gap-2 hover:bg-electric-blue-light transform hover:scale-105 transition-all duration-300"
                >
                  <Phone size={16} />
                  Book with Joel
                </motion.a>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Hair Wash - Special Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          whileHover={{ scale: 1.02 }}
          className="mt-8"
        >
          <div className="bg-gradient-primary p-8 rounded-3xl shadow-lg text-white">
            <div className="text-center">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Droplets className="text-2xl text-white" size={28} />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Hair Wash</h3>
              <p className="text-white/90 mb-4">Refreshing hair wash service to complete your experience</p>
              <div className="text-3xl font-bold mb-2">$5</div>
              <p className="text-white/80 mb-6">5 minutes</p>
              <motion.a
                href="https://booksy.com/en-us/618982_exquisite-barber-parlor-joel_barber-shop_28894_albuquerque"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-round bg-white text-electric-blue px-8 py-3 font-semibold inline-flex items-center gap-2 hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
              >
                <Phone size={16} />
                Book with Joel
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
