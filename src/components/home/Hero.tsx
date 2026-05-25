"use client"
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  Activity,
  Stethoscope,
  Brain,
  Heart,
  Bone,
  Baby,
  Search,
  CheckCircle2,
  Calendar,
} from 'lucide-react'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader } from '../ui/card'
import { Input } from '../ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'


const symptomSuggestions = [
  {
    label: 'Chest pain',
    icon: Heart,
  },
  {
    label: 'Headache',
    icon: Brain,
  },
  {
    label: 'Joint pain',
    icon: Bone,
  },
  {
    label: 'Child fever',
    icon: Baby,
  },
  {
    label: 'Fatigue',
    icon: Activity,
  },
]
const Hero = () => {
  const [symptom, setSymptom] = useState('')
  const [isMatching, setIsMatching] = useState(false)
  const [matched, setMatched] = useState(false)
  useEffect(() => {
    if (isMatching) {
      const t = setTimeout(() => {
        setIsMatching(false)
        setMatched(true)
      }, 1600)
      return () => clearTimeout(t)
    }
  }, [isMatching])
  const handleMatch = () => {
    if (!symptom.trim()) return
    setMatched(false)
    setIsMatching(true)
  }
  const handleChipClick = (label: string) => {
    setSymptom(label)
    setMatched(false)
    setIsMatching(true)
  }
  return (
    <section
      id="ai-match"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full bg-accent/40 rounded-bl-[100px] lg:w-3/5 lg:rounded-bl-[200px]" />
      <div className="absolute top-40 left-10 -z-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="max-w-2xl"
          >
            <Badge className="mb-6 gap-1.5 rounded-full">
              <Sparkles size={14} />
              AI-powered doctor matching
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.05] mb-6 tracking-tight">
              Find the{' '}
              <span className="text-primary relative">
                right doctor
                <svg
                  className="absolute -bottom-2 left-0 w-full text-accent"
                  height="8"
                  viewBox="0 0 200 8"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 6 Q 50 0, 100 4 T 200 4"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
              <br />
              in seconds with AI.
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Describe your symptoms — our medical AI instantly matches you with
              the best-fit specialist from our network of board-certified
              doctors.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button size="lg" className="rounded-full">
                <Calendar />
                Book appointment
              </Button>
              <Button size="lg" variant="outline" className="rounded-full">
                Talk to a doctor
                <ArrowRight />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-6 border-t">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <ShieldCheck className="text-primary" size={20} />
                HIPAA Compliant
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <CheckCircle2 className="text-primary" size={20} />
                Verified Doctors
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Star
                  size={18}
                  className="text-yellow-400"
                  fill="currentColor"
                />
                4.9/5 (12k+ reviews)
              </div>
            </div>
          </motion.div>

          {/* Right Content - AI Finder Widget */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="relative lg:ml-auto w-full max-w-lg"
          >
            <Card className="relative shadow-2xl gap-0">
              <CardHeader className="pb-5 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">
                        AI Doctor Match
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Powered by IN-Health AI
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className="gap-1.5 bg-green-50 text-green-700 hover:bg-green-50"
                  >
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    Live
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="pt-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  What's bothering you?
                </label>
                <div className="relative mb-4">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground z-10"
                  />
                  <Input
                    value={symptom}
                    onChange={(e) => setSymptom(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleMatch()}
                    placeholder="e.g. persistent cough for 3 days"
                    className="pl-11 h-12 bg-muted"
                  />
                </div>

                {/* Symptom chips */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {symptomSuggestions.map(({ label, icon: Icon }) => (
                    <button
                      key={label}
                      onClick={() => handleChipClick(label)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent hover:bg-accent/70 text-accent-foreground text-xs font-medium rounded-full border border-accent transition-colors"
                    >
                      <Icon size={12} />
                      {label}
                    </button>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  onClick={handleMatch}
                  disabled={!symptom.trim() || isMatching}
                  size="lg"
                  className="w-full"
                >
                  {isMatching ? (
                    <>
                      <Sparkles className="animate-pulse" />
                      AI is matching you...
                    </>
                  ) : (
                    <>
                      <Sparkles />
                      Find my doctor
                      <ArrowRight />
                    </>
                  )}
                </Button>

                {/* Result */}
                <AnimatePresence>
                  {matched && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        height: 'auto',
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                      }}
                      transition={{
                        duration: 0.4,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 p-4 bg-accent border border-accent rounded-2xl flex items-center gap-4">
                        <Avatar className="size-14 border-2 border-background shadow-sm">
                          <AvatarImage
                            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200"
                            alt="Dr. Sarah Jenkins"
                          />
                          <AvatarFallback>SJ</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                              Best match · 98%
                            </span>
                          </div>
                          <p className="font-bold text-foreground truncate">
                            Dr. Sarah Jenkins
                          </p>
                          <p className="text-xs text-accent-foreground truncate">
                            Primary Care · 4.9 ★ · Available today
                          </p>
                        </div>
                        <Button size="sm">Book</Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>

            {/* Floating badge */}
            <motion.div
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.8,
              }}
              className="absolute -bottom-5 -left-4 sm:-left-8 bg-card p-3 rounded-2xl shadow-xl border flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary">
                <Stethoscope size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Doctors online
                </p>
                <p className="text-sm font-bold text-foreground">
                  200+ specialists
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero