import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-6">
            <span className="text-3xl font-bold text-white">Exquisite</span>
            <span className="text-3xl font-bold text-electric-blue">Barber Parlor</span>
          </div>
          <p className="text-gray-400 mb-6">Premium grooming experience in Albuquerque</p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <motion.a
              href="tel:+15056394271"
              whileHover={{ scale: 1.1, color: "var(--electric-blue)" }}
              className="text-gray-400 hover:text-electric-blue transition-colors duration-300"
            >
              <Phone size={24} />
            </motion.a>
            <motion.a
              href="https://www.google.ca/maps/place/Exquisite+Barber+Parlor/@35.1094921,-106.590634,17z"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, color: "var(--electric-blue)" }}
              className="text-gray-400 hover:text-electric-blue transition-colors duration-300"
            >
              <MapPin size={24} />
            </motion.a>
          </div>
          
          <p className="text-gray-500 text-sm">© 2024 Exquisite Barber Parlor. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
