import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="py-40 bg-white text-black text-center relative overflow-hidden">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto px-4 relative z-10"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">Ready to Dominate?</h2>
        <p className="text-xl text-gray-600 mb-10">
          Join the elite tier of brokers leveraging Advertiq Labs to outpace the competition.
        </p>
        <button className="bg-black text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-colors">
          Claim Your Market Share
        </button>
      </motion.div>
    </section>
  );
}
