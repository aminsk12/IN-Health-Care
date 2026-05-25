"use client"
import  { useEffect, useState } from 'react'
import { HeartPulse, Menu, Sparkles, LogIn } from 'lucide-react'
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import Link from 'next/link'


const PublicNavbar = () =>  {
  const [isScrolled, setIsScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  const navLinks = [
    {
      name: 'AI Match',
      href: '#ai-match',
      highlight: true,
    },
    {
      name: 'Services',
      href: '#services',
    },
    {
      name: 'How it works',
      href: '#how-it-works',
    },
    {
      name: 'Doctors',
      href: '#top-doctors',
    },
    {
      name: 'Pricing',
      href: '#pricing',
    },
  ]
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-md border-b shadow-sm py-3' : 'bg-transparent py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="bg-primary text-primary-foreground p-2 rounded-xl group-hover:opacity-90 transition-opacity">
              <HeartPulse size={24} strokeWidth={2.5} />
            </div>
            <span className="font-heading font-bold text-xl text-foreground tracking-tight">
              IN-Health-Care
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors inline-flex items-center gap-1.5 ${link.highlight ? 'text-primary hover:text-primary/80' : 'text-muted-foreground hover:text-primary'}`}
              >
                {link.highlight && <Sparkles size={14} />}
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2">
            <Button variant="ghost">Sign up</Button>
            <Button className="rounded-full">
              <LogIn />
              Log in
            </Button>
          </div>

          {/* Mobile Trigger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[360px]">
              <SheetHeader>
                <SheetTitle className="font-heading flex items-center gap-2">
                  <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                    <HeartPulse size={18} strokeWidth={2.5} />
                  </div>
                  IN-Health-Care
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 mt-6 px-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 px-3 py-3 text-base font-medium rounded-lg transition-colors ${link.highlight ? 'text-primary bg-accent hover:bg-accent/80' : 'text-foreground hover:bg-secondary hover:text-primary'}`}
                  >
                    {link.highlight && <Sparkles size={16} />}
                    {link.name}
                  </Link>
                ))}
                <div className="mt-6 px-1 flex flex-col gap-2">
                  <Button
                    variant="outline"
                    className="w-full justify-center"
                    onClick={() => setOpen(false)}
                  >
                    Sign up
                  </Button>
                  <Button
                    className="w-full justify-center"
                    onClick={() => setOpen(false)}
                  >
                    <LogIn />
                    Log in
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}


export default PublicNavbar