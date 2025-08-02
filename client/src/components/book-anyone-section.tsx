import { motion } from "framer-motion";
import { fadeInUp } from "../lib/animations";
import { Phone } from "lucide-react";

export function BookAnyoneSection() {
  return (
    <section className="py-20 bg-gradient-to-tr from-electric-blue via-blue-600 to-purple-700 text-white relative overflow-hidden">
      {/* Ultra crazy floating animations */}
      <motion.div
        className="absolute top-1/4 left-10 w-24 h-24 bg-white/20 rounded-full"
        animate={{
          x: [0, 200, -100, 300, 0],
          y: [0, -100, 200, -50, 0],
          scale: [1, 2, 0.5, 1.5, 1],
          rotate: [0, 720, -360, 1080, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-20 w-16 h-16 bg-gradient-to-r from-yellow-400/30 to-white/30 rounded-lg"
        animate={{
          rotate: [0, 180, 360, 540, 720],
          scale: [1, 0.3, 2, 0.8, 1],
          skewX: [0, 25, -25, 15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "backInOut",
        }}
      />
      <motion.div
        className="absolute top-10 right-1/3 w-8 h-8 bg-electric-blue/60 rounded-full"
        animate={{
          y: [0, -300, 100, -150, 0],
          opacity: [1, 0.2, 1, 0.5, 1],
          scale: [1, 3, 0.2, 1.8, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
      />
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#0d0d0d]">
            Book with
            <span className="text-gradient"> Anyone</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Can't book with Joel? No problem! Our talented team of barbers is ready to provide you with exceptional service.
          </p>
          <motion.a
            href="tel:+15056394271"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-round bg-electric-blue text-white px-12 py-4 text-xl font-semibold inline-flex items-center gap-3 shadow-2xl hover:shadow-electric-blue/25 hover:bg-electric-blue-light transform hover:scale-105 transition-all duration-300"
          >
            <Phone size={24} />
            Book Now - (505) 639-4271
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
