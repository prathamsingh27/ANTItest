import { motion } from 'framer-motion'

export default function Features() {
  const features = [
    { title: "Targeted Demographics", desc: "Reach precise audiences tailored to your luxury listings." },
    { title: "High-Net-Worth Network", desc: "Access creators whose followers are pre-qualified buyers." },
    { title: "Brand Authority", desc: "Position yourself as the premier broker in your territory." }
  ];

  return (
    <section className="py-32 bg-black">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-gray-900 border border-gray-800 p-8 rounded-3xl"
            >
              <h3 className="text-2xl font-bold mb-4">{feat.title}</h3>
              <p className="text-gray-400">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
