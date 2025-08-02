import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../lib/animations";

const workImages = [
  {
    src: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/618982/biz_photo/787786ff8f1749b0b7f39a8bd672f1-exquisite-barber-parlor-joel-biz-photo-9ebe3bc727a74b3781bca4e78a7381-booksy.jpeg?size=640x427",
    alt: "Professional haircut with precise fade and styling",
  },
  {
    src: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/618982/biz_photo/8f7999e43cdc4e738f584c9383735e-exquisite-barber-parlor-joel-biz-photo-abb3c57a36c4445ba5af7510dfa264-booksy.jpeg?size=640x427",
    alt: "Kids haircut with modern styling and clean lines",
  },
  {
    src: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/618982/biz_photo/8d63704ee4404eeeb313f1de36efff-exquisite-barber-parlor-joel-biz-photo-1ea878809fa14c6ea54a438e8b8b6b-booksy.jpeg?size=640x427",
    alt: "Sharp fade haircut with professional finish",
  },
  {
    src: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/618982/biz_photo/ecd55432a96c40bfb8a49864878f0c-exquisite-barber-parlor-joel-biz-photo-eabb4fdae6f94cf3ac7027482d7e80-booksy.jpeg?size=640x427",
    alt: "Modern men's haircut with beard styling",
  },
];

export function WorkSection() {
  return (
    <section id="work" className="py-20 bg-gradient-to-br from-gray-900 via-black to-electric-blue/30 relative overflow-hidden">
      {/* Crazy animated background elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-r from-electric-blue/40 to-white/20 rounded-full"
        animate={{
          scale: [1, 2, 0.5, 1],
          rotate: [0, 360, -180, 0],
          x: [0, -100, 100, 0],
          y: [0, 50, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-10 left-20 w-20 h-20 bg-gradient-to-br from-white/30 to-electric-blue/20 rounded-2xl"
        animate={{
          rotate: [0, 45, 90, 135, 180, 225, 270, 315, 360],
          scale: [1, 1.3, 0.7, 1.5, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-4 h-4 bg-electric-blue rounded-full"
        animate={{
          y: [0, -200, 200, 0],
          opacity: [1, 0.3, 1, 0.5, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our
            <span className="text-gradient"> Work</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See the artistry and precision that goes into every cut. Our portfolio showcases the quality and attention to detail you can expect.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10"
        >
          {workImages.map((image, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ 
                scale: 1.1,
                rotateY: 15,
                rotateX: 10,
                z: 50,
                boxShadow: "0 30px 60px rgba(59, 130, 246, 0.4)"
              }}
              transition={{ 
                duration: 0.6,
                type: "spring",
                stiffness: 200
              }}
              className="overflow-hidden rounded-3xl shadow-2xl border-2 border-electric-blue/30 animate-glow"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-80 object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
