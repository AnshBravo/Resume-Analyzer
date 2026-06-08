import { motion } from 'framer-motion';

interface FeatureCard {
  step: string;
  title: string;
  description: string;
  badge: string;
}

export default function Features() {
  const featuresData: FeatureCard[] = [
    {
      step: "01",
      badge: "Upload",
      title: "Drop Your Resume",
      description: "Support for PDF and DOCX formats. Our system safely parses your text structure in seconds without compromising your privacy."
    },
    {
      step: "02",
      badge: "AI Deep Scan",
      title: "ATS Optimization Parse",
      description: "We evaluate your background against current industry standards, highlighting hidden structural formatting issues and missing keywords."
    },
    {
      step: "03",
      badge: "Analysis",
      title: "Get Real-time Score",
      description: "Receive an instant breakdown detailing visual metrics, impact verbs, and actionable suggestions to format your experience better."
    }
  ];

  return (
    <section 
      id="about"
      style={{ fontFamily: "'Google Sans', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
      className="w-full max-w-5xl mx-auto px-6 py-24 flex flex-col items-center gap-16"
    >
      {/* Section Header Text */}
      <div className="text-center space-y-3">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-4xl font-extrabold tracking-tight bg-linear-to-r from-rose-900 via-red-950 to-rose-600 bg-clip-text text-transparent"
        >
          How It Works
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="text-base md:text-lg font-medium text-[#5E5C6C] max-w-md mx-auto"
        >
          Transform your job application process in three simple steps.
        </motion.p>
      </div>

      {/* Grid Layout Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {featuresData.map((feature, index) => (
          <motion.div
            key={index}
            // Starts hidden slightly lower down
            initial={{ opacity: 0, y: 30 }}
            // Animates only when scrolled into the viewport window
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            // Staggers each card entry timing based on its array index
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.15 }}
            whileHover={{ y: -4, scale: 1.01 }}
            className="group relative border border-rose-100/40 rounded-2xl p-6 bg-white/60 backdrop-blur-xs shadow-xs hover:shadow-md hover:border-rose-200/60 transition-all duration-300 flex flex-col justify-between min-h-[250px]"
          >
            <div>
              {/* Card Badge Header line */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-rose-50 text-rose-900/80 tracking-wide uppercase">
                  {feature.badge}
                </span>
                <span className="text-3xl font-black text-rose-950/10 group-hover:text-rose-950/20 transition-colors duration-300">
                  {feature.step}
                </span>
              </div>

              {/* Title & Description text */}
              <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#5E5C6C] leading-relaxed font-normal">
                {feature.description}
              </p>
            </div>

            {/* Micro bottom accent gradient bar that glows on card hover */}
            <div className="h-1 w-0 bg-linear-to-r from-rose-900 to-rose-600 rounded-full mt-6 group-hover:w-12 transition-all duration-300 ease-out" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}