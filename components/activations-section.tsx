"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Sparkles, Dumbbell, Building2, Calendar } from "lucide-react"

const activations = [
  {
    icon: Sparkles,
    title: "Free Tasting Events",
    description: "Try FROZIEN at exclusive pop-up events near you. Bring the squad.",
    cta: "Find Events",
  },
  {
    icon: Dumbbell,
    title: "Gyms & Studios",
    description: "Partner with us to fuel your fitness community post-workout.",
    cta: "Partner With Us",
  },
  {
    icon: Building2,
    title: "Corporate Offices",
    description: "Power up your team. Bulk FROZIEN orders for offices & co-working spaces.",
    cta: "Get Quote",
  },
  {
    icon: Calendar,
    title: "Event Organizers",
    description: "Serve FROZIEN at your next big event. Premium taste, premium feel.",
    cta: "Sponsor Event",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
}

export function ActivationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="distributors" className="relative py-16 bg-white overflow-hidden">
      {/* Subtle ice blue background tint */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#48CAE4]/5 via-white to-[#CED4DA]/10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-10"
        >
          <motion.span
            className="font-mono text-[#14213D]/60 text-xs tracking-widest inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            ACTIVATIONS
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-[#14213D] tracking-tighter mt-2 overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.2 }}
            >
              EXPERIENCE{" "}
            </motion.span>
            <motion.span
              className="ice-text inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.3 }}
            >
              FROZIEN
            </motion.span>
          </h2>
          <motion.p
            className="text-sm text-[#14213D]/60 font-mono mt-2 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            From tasting pop-ups to corporate partnerships, bring FROZIEN into your world.
          </motion.p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {activations.map((activation) => (
            <motion.div
              key={activation.title}
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 17 },
              }}
              className="group bg-[#14213D] rounded-2xl p-6 cursor-pointer relative overflow-hidden"
            >
              {/* Ice blue fill on hover */}
              <motion.div
                className="absolute inset-0 bg-[#48CAE4]/0 group-hover:bg-[#48CAE4]"
                transition={{ duration: 0.4 }}
              />

              <div className="relative z-10">
                <motion.div
                  className="w-11 h-11 rounded-xl bg-[#48CAE4] flex items-center justify-center mb-4 group-hover:bg-[#14213D] transition-colors duration-300"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <activation.icon className="w-5 h-5 text-[#14213D] group-hover:text-[#48CAE4] transition-colors duration-300" />
                </motion.div>

                <h3 className="text-lg font-black text-white group-hover:text-[#14213D] tracking-tight mb-2 transition-colors duration-300">
                  {activation.title}
                </h3>
                <p className="text-white/60 group-hover:text-[#14213D]/60 font-mono text-xs leading-relaxed mb-4 transition-colors duration-300">
                  {activation.description}
                </p>

                <motion.button
                  className="flex items-center gap-2 text-[#48CAE4] group-hover:text-[#14213D] font-bold text-xs tracking-wide transition-colors duration-300"
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {activation.cta}
                  <motion.svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
