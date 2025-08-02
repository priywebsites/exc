import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../lib/animations";
import { Star } from "lucide-react";

const reviews = [
  {
    text: "It's perfect haircut and beard trim",
    author: "Bryan L.",
    verified: true,
  },
  {
    text: "Professional, skilled and always on time!",
    author: "Flo F.",
    verified: true,
  },
  {
    text: "Best haircut I've gotten all year and really took his time with my beard",
    author: "Solomon Z.",
    verified: true,
  },
  {
    text: "Joel and Migs run a clean machine. Quality work always. I've been a customer for over 3 years now.",
    author: "Collin M.",
    verified: true,
  },
  {
    text: "Joel gives an precise, expert haircut and beard trim; best I've experienced in Albuquerque!",
    author: "Ed K.",
    verified: true,
  },
  {
    text: "After my last appointment, I was at dinner with my girl. Her words: 'Baby! Your beard is just PERFECT!'",
    author: "Darren K.",
    verified: true,
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 bg-gradient-to-br from-white via-electric-blue/5 to-gray-100 relative overflow-hidden">
      {/* Crazy floating elements */}
      <motion.div
        className="absolute top-10 left-1/4 w-16 h-16 bg-gradient-to-r from-electric-blue/30 to-transparent rounded-full"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 50, 0],
          scale: [1, 1.5, 0.8, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-1/4 w-12 h-12 bg-gradient-to-br from-gray-400/20 to-electric-blue/20 rounded-lg"
        animate={{
          rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
          scale: [1, 1.2, 1, 0.8, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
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
            What Our
            <span className="text-gradient"> Clients Say</span>
          </h2>
          <div className="flex items-center justify-center mb-6">
            <div className="flex text-yellow-400 text-2xl mr-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="fill-current" size={24} />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">5.0</span>
            <span className="text-gray-600 ml-2">(231+ reviews)</span>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ 
                y: -10,
                scale: 1.05,
                rotateY: 8,
                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.2)"
              }}
              transition={{ duration: 0.4, type: "spring" }}
              className="bg-light-gray p-8 rounded-3xl shadow-lg hover:shadow-xl"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="fill-current" size={16} />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
              <div className="font-semibold text-gray-900">{review.author}</div>
              {review.verified && (
                <div className="text-gray-600 text-sm">Verified Booksy User</div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
