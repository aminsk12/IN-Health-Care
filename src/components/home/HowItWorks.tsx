"use client"
import { motion } from 'framer-motion'
import { Sparkles, Calendar, Video, HeartHandshake } from 'lucide-react'
export function HowItWorks() {
  const steps = [
    {
      icon: <Sparkles size={28} />,
      title: 'AI Match',
      description:
        'Tell us your symptoms — our AI suggests the best-fit doctor for you.',
    },
    {
      icon: <Calendar size={28} />,
      title: 'Book Appointment',
      description:
        'Pick a time and format — in-home, in-clinic, or video — that works for you.',
    },
    {
      icon: <Video size={28} />,
      title: 'Consultation',
      description:
        'Meet with your doctor face-to-face, in person or via secure video call.',
    },
    {
      icon: <HeartHandshake size={28} />,
      title: 'Follow-up Care',
      description:
        'We stay in touch to monitor progress and adjust treatment as needed.',
    },
  ]
  return (
    <section id="how-it-works" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-700 font-semibold tracking-wide uppercase text-sm mb-3">
            How It Works
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Simple steps to better health
          </h3>
          <p className="text-lg text-slate-600">
            Getting the care you need shouldn't be complicated. We've
            streamlined the process to put your health first.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-200 -z-10"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 bg-white border-4 border-brand-50 rounded-full flex items-center justify-center text-brand-700 shadow-sm mb-6 relative z-10">
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-700 text-white rounded-full flex items-center justify-center font-bold text-sm border-4 border-white">
                    {index + 1}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
