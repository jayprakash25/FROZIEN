"use client"

import type React from "react"

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Dumbbell, Flame, Leaf, Sparkles } from "lucide-react"

const features = [
  {
    icon: Dumbbell,
    title: "12g",
    subtitle: "Protein Per Serving",
    description: "More protein than a whole egg — in every single scoop",
    accent: "#48CAE4",
  },
  {
    icon: Flame,
    title: "0g",
    subtitle: "Added Sugar",
    description: "Sweetened naturally — all the bliss, none of the spike",
    accent: "#E5C07B",
  },
  {
    icon: Leaf,
    title: "150",
    subtitle: "Calories Only",
    description: "A full dessert experience at a fraction of the cost",
    accent: "#48CAE4",
  },
  {
    icon: Sparkles,
    title: "100%",
    subtitle: "Real Ingredients",
    description: "No fillers. No junk. Just clean, indulgent goodness.",
    accent: "#E5C07B",
  },
]

function FeatureCard({ feature, index }: { feature: (typeof features)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    x.set(mouseX / width - 0.5)
    y.set(mouseY / height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group cursor-pointer"
    >
      {/* Animated border glow */}
      <motion.div
        className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${feature.accent}40, transparent, ${feature.accent}40)`,
          filter: "blur(8px)",
        }}
      />

      {/* Card — using sapphire dark bg */}
      <div className="relative bg-[#0d1a2e] rounded-2xl p-5 border border-[#48CAE4]/15 overflow-hidden h-full">
        {/* Ice shimmer on hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          initial={false}
          animate={
            isHovered
              ? {
                  background: [
                    "linear-gradient(105deg, transparent 20%, rgba(72,202,228,0.04) 25%, transparent 30%)",
                    "linear-gradient(105deg, transparent 70%, rgba(72,202,228,0.04) 75%, transparent 80%)",
                  ],
                }
              : {}
          }
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full min-h-[140px]">
          {/* Icon */}
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 relative"
            style={{ backgroundColor: `${feature.accent}20` }}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div
              className="absolute inset-0 rounded-xl"
              style={{ backgroundColor: feature.accent }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isHovered ? { opacity: [0.2, 0.4, 0.2], scale: [1, 1.2, 1] } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            />
            <feature.icon className="w-5 h-5 relative z-10" style={{ color: feature.accent }} />
          </motion.div>

          {/* Stat */}
          <div className="flex-1">
            <motion.div
              className="text-3xl font-black tracking-tight text-white"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 + index * 0.1 }}
            >
              <span style={{ color: feature.accent }}>{feature.title}</span>
            </motion.div>
            <h3 className="text-sm font-semibold text-white mt-1">{feature.subtitle}</h3>
            <p className="text-xs text-white/50 mt-1 font-mono">{feature.description}</p>
          </div>

          {/* Bottom accent line */}
          <motion.div
            className="h-[2px] rounded-full mt-4"
            style={{ backgroundColor: feature.accent }}
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 + index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
          />
        </div>
      </div>
    </motion.div>
  )
}

export function BentoGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section id="formula" className="relative py-16 bg-[#14213D] overflow-hidden">
      {/* Layered gradient depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#14213D] via-[#0d1a2e] to-[#14213D]" />
      {/* Subtle frost overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(72,202,228,0.08)_0%,transparent_60%)]" />

      <div ref={ref} className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <motion.span
            className="inline-block font-mono text-[#48CAE4] text-[10px] tracking-[0.3em] uppercase"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: 0.1 }}
          >
            The Nutrition
          </motion.span>

          <div className="overflow-hidden mt-2">
            <motion.h2
              className="text-3xl md:text-4xl font-black text-white tracking-tight"
              initial={{ y: 60 }}
              animate={isInView ? { y: 0 } : { y: 60 }}
              transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1], delay: 0.15 }}
            >
              Why FROZIEN Hits Different
            </motion.h2>
          </div>

          <motion.p
            className="text-[#CED4DA]/60 font-mono text-xs mt-3 max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.35 }}
          >
            We packed more protein into one tub than most protein bars.
            Ice cream that actually works for you.
          </motion.p>

          {/* Animated underline */}
          <motion.div
            className="h-[2px] w-12 bg-[#48CAE4] mx-auto mt-3 rounded-full"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
          />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        {/* Protein emphasis banner */}
        <motion.div
          className="mt-8 rounded-2xl bg-gradient-to-r from-[#48CAE4]/10 via-[#48CAE4]/20 to-[#48CAE4]/10 border border-[#48CAE4]/25 p-5 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-white font-black text-lg md:text-2xl tracking-tight">
            <span className="ice-text">12g of protein</span>
            <span className="text-white/80"> — per single serving. No compromises.</span>
          </p>
          <p className="text-[#CED4DA]/50 font-mono text-xs mt-1">That's more protein than 2 large eggs.</p>
        </motion.div>
      </div>
    </section>
  )
}
