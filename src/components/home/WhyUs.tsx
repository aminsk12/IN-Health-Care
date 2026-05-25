"use client"
import { motion } from 'framer-motion'
import { Clock, Shield, CreditCard, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'
import whyUsImg from "../../assets/whyUsImg.avif"
export function WhyUs() {
  const features = [
    {
      icon: <Clock className="text-brand-600" size={24} />,
      title: 'Same-day appointments',
      description:
        "Don't wait weeks to feel better. We offer same-day and next-day availability.",
    },
    {
      icon: <Shield className="text-brand-600" size={24} />,
      title: 'Board-certified doctors',
      description:
        'Our medical team consists of highly vetted, experienced professionals.',
    },
    {
      icon: <CreditCard className="text-brand-600" size={24} />,
      title: 'Transparent pricing',
      description:
        "No surprise bills. Know exactly what you'll pay before your visit.",
    },
    {
      icon: <CheckCircle2 className="text-brand-600" size={24} />,
      title: 'Major insurance accepted',
      description:
        'We work with most major insurance networks to keep your care affordable.',
    },
  ]
  return (
     <section id="why-us" className="py-24 bg-accent/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <Image
                src={whyUsImg}
                alt="Modern clinic interior"
                className="w-full h-[600px] object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent rounded-full mix-blend-multiply filter blur-2xl opacity-70" />
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-primary/30 rounded-full mix-blend-multiply filter blur-2xl opacity-70" />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
              Why Choose Us
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 tracking-tight">
              Healthcare designed around your life
            </h3>
            <p className="text-lg text-muted-foreground mb-10">
              We believe that accessing quality healthcare should be seamless,
              transparent, and compassionate. Here&apos;s why thousands of patients
              trust us with their health.
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-background rounded-xl shadow-sm border flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WhyUs