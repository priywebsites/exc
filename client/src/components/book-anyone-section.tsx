import { motion } from "framer-motion";
import { fadeInUp } from "../lib/animations";
import { Phone } from "lucide-react";

export function BookAnyoneSection() {
  return (
    <section className="py-20 bg-gradient-dark">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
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
