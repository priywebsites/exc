import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../lib/animations";

const workImages = [
  {
    src: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/618982/biz_photo/787786ff8f1749b0b7f39a8bd672f1-exquisite-barber-parlor-joel-biz-photo-9ebe3bc727a74b3781bca4e78a7381-booksy.jpeg?size=640x427",
    alt: "Exquisite Barber Parlor interior",
  },
  {
    src: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/618982/biz_photo/8f7999e43cdc4e738f584c9383735e-exquisite-barber-parlor-joel-biz-photo-abb3c57a36c4445ba5af7510dfa264-booksy.jpeg?size=640x427",
    alt: "Professional barbershop setup",
  },
  {
    src: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/618982/biz_photo/8d63704ee4404eeeb313f1de36efff-exquisite-barber-parlor-joel-biz-photo-1ea878809fa14c6ea54a438e8b8b6b-booksy.jpeg?size=640x427",
    alt: "Modern barber chair and styling station",
  },
  {
    src: "https://d2zdpiztbgorvt.cloudfront.net/region1/us/618982/biz_photo/ecd55432a96c40bfb8a49864878f0c-exquisite-barber-parlor-joel-biz-photo-eabb4fdae6f94cf3ac7027482d7e80-booksy.jpeg?size=640x427",
    alt: "Elegant barbershop ambiance",
  },
];

export function WorkSection() {
  return (
    <section id="work" className="py-20 bg-gradient-to-tl from-gray-50 via-white to-electric-blue/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our
            <span className="text-gradient"> Work</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See the artistry and precision that goes into every cut. Our portfolio showcases the quality and attention to detail you can expect.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {workImages.map((image, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden rounded-3xl shadow-2xl"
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
