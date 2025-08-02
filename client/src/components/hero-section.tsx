import { motion } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";
import { AnimatedText } from "./ui/animated-text";

export function HeroSection() {
  const scrollToNext = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-gray-900/50 to-electric-blue/30 backdrop-blur-sm z-10" />
        <img
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080"
          alt="Modern barbershop interior"
          className="w-full h-full object-cover brightness-40 filter"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            <AnimatedText text="EXQUISITE" delay={0.5} />
            <div className="text-gradient">
              <AnimatedText text="BARBER PARLOR" delay={0.8} />
            </div>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto"
        >
          Premium grooming experience in the heart of Albuquerque. Where tradition meets modern style.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <a
            href="tel:+15056394271"
            className="btn-round bg-electric-blue text-white px-8 py-4 text-lg font-semibold inline-flex items-center gap-3 shadow-2xl hover:shadow-electric-blue/25 hover:bg-electric-blue-light transition-all duration-300"
          >
            <Phone size={20} />
            Book Now
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 1,
          y: [0, 10, 0]
        }}
        transition={{ 
          opacity: { duration: 0.8, delay: 2 },
          y: { duration: 2, repeat: Infinity }
        }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={scrollToNext}
      >
        <ChevronDown className="text-white text-2xl" />
      </motion.div>
    </section>
  );
}
