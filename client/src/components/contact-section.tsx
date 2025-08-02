import { motion } from "framer-motion";
import { fadeInUp, fadeInLeft, fadeInRight, explosiveEntry, crazySlideIn } from "../lib/animations";
import { MapPin, Phone, Clock } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-black to-electric-blue/20 text-white relative overflow-hidden">
      {/* Animated particles */}
      <motion.div
        className="absolute top-20 left-1/4 w-2 h-2 bg-electric-blue rounded-full"
        animate={{
          y: [0, -100, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: 0,
        }}
      />
      <motion.div
        className="absolute top-40 right-1/3 w-3 h-3 bg-white rounded-full"
        animate={{
          y: [0, -120, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          delay: 1,
        }}
      />
      <motion.div
        className="absolute bottom-40 left-1/2 w-1.5 h-1.5 bg-electric-blue/70 rounded-full"
        animate={{
          y: [0, -80, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          delay: 2,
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Find
            <span className="text-gradient"> Us</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Visit us at our convenient Albuquerque location. We're here to serve you with premium grooming services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
          >
            <div className="bg-white p-8 rounded-3xl shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Visit Our Parlor</h3>

              <div className="space-y-6">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start"
                >
                  <div className="w-12 h-12 bg-electric-blue/10 rounded-full flex items-center justify-center mr-4 mt-1">
                    <MapPin className="text-electric-blue" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                    <p className="text-gray-600">
                      4717 Menaul Blvd NE Suite B<br />
                      Albuquerque, NM 87110
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start"
                >
                  <div className="w-12 h-12 bg-electric-blue/10 rounded-full flex items-center justify-center mr-4 mt-1">
                    <Phone className="text-electric-blue" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <p className="text-gray-600">(505) 639-4271</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start"
                >
                  <div className="w-12 h-12 bg-electric-blue/10 rounded-full flex items-center justify-center mr-4 mt-1">
                    <Clock className="text-electric-blue" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Business Hours</h4>
                    <div className="space-y-2 text-gray-600">
                      <div className="flex justify-between">
                        <span>Monday:</span>
                        <span>10:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tuesday - Friday:</span>
                        <span>10:00 AM - 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday:</span>
                        <span>10:00 AM - 2:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday:</span>
                        <span className="text-red-500">Closed</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-8">
                <motion.a
                  href="tel:+15056394271"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-round bg-electric-blue text-white w-full py-4 text-center font-semibold flex items-center justify-center gap-3 hover:bg-electric-blue-light transform hover:scale-105 transition-all duration-300"
                >
                  <Phone size={20} />
                  Call Now to Book
                </motion.a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white p-2 rounded-3xl shadow-2xl h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3263.2489!2d-106.590634!3d35.1094921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87227540fe5193f1%3A0xb15bea3970601d9a!2sExquisite%20Barber%20Parlor!5e0!3m2!1sen!2sus!4v1642687234567!5m2!1sen!2sus"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: "20px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Exquisite Barber Parlor Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
