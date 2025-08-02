import { motion } from "framer-motion";
import { fadeInUp, fadeInLeft, fadeInRight, crazySlideIn, explosiveEntry, magneticHover } from "../lib/animations";
import { Star, Users } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 via-white to-electric-blue/10 relative overflow-hidden">
      {/* Floating geometric shapes */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-electric-blue/20 rounded-full"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-r from-electric-blue/10 to-gray-200/30 rounded-3xl"
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={crazySlideIn}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Our
              <span className="text-gradient block">Parlor</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Exquisite Barber Parlor, we believe in the art of traditional barbering combined with modern techniques.
              Joel brings years of expertise and passion to every cut, creating an experience that goes beyond just a haircut.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our mission is to provide exceptional grooming services in a comfortable, professional environment where
              every client leaves looking and feeling their absolute best.
            </p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.2,
                  },
                },
              }}
              className="grid grid-cols-2 gap-6"
            >
              <motion.div
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white rounded-3xl shadow-lg"
              >
                <div className="flex justify-center mb-3">
                  <Star className="text-yellow-400 fill-current" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-electric-blue mb-2">5.0</h3>
                <p className="text-gray-600">Star Rating</p>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-white rounded-3xl shadow-lg"
              >
                <div className="flex justify-center mb-3">
                  <Users className="text-electric-blue" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-electric-blue mb-2">231+</h3>
                <p className="text-gray-600">Happy Clients</p>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Professional barber at work"
              className="rounded-3xl shadow-2xl w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
