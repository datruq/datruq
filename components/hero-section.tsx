"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // This ensures the section is properly registered for scroll navigation
    if (sectionRef.current) {
      sectionRef.current.id = "inicio"
    }
  }, [])

  const scrollToNextSection = () => {
    const nextSection = document.querySelector("#datruq")
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center relative pt-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-amber-50/50 to-background dark:from-amber-950/10 dark:to-background"></div>
      <div className="container mx-auto px-4 py-16 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Desarrollador de Software <span className="text-primary">Profesional</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mb-10">
          Creando experiencias digitales excepcionales con las últimas tecnologías web
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" onClick={scrollToNextSection}>
            Ver mis proyectos
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contacto">Contáctame</a>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Button variant="ghost" size="icon" onClick={scrollToNextSection} aria-label="Scroll Down">
          <ArrowDown className="h-6 w-6" />
        </Button>
      </div>
    </section>
  )
}
