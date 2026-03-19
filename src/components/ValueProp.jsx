import { motion, useScroll, useTransform } from 'framer-motion'

export default function ValueProp() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  return (
    <section className="py-32 bg-appleGray relative z-10">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8">The market has shifted. Have you?</h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Traditional marketing fails to capture attention. High-net-worth buyers live on social. By integrating influencer reach, your listings become cultural moments—driving unprecedented views, aggressive bids, and record-breaking closings.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
