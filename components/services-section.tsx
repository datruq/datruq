"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Palette, FileCode, Layers, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const skills = [
  {
    id: 1,
    name: "HTML5",
    icon: <FileCode className="h-8 w-8 text-amber-600" />,
    description: "Estructuras semánticas y accesibles para una base sólida",
  },
  {
    id: 2,
    name: "CSS",
    icon: <Palette className="h-8 w-8 text-amber-800" />,
    description: "Diseños responsivos y animaciones fluidas",
  },
  {
    id: 3,
    name: "JavaScript",
    icon: <Code className="h-8 w-8 text-amber-700" />,
    description: "Interactividad dinámica y experiencias de usuario mejoradas",
  },
  {
    id: 4,
    name: "React",
    icon: <Layers className="h-8 w-8 text-amber-900" />,
    description: "Interfaces de usuario componentes y de alto rendimiento",
  },
]

const projects = [
  {
    id: 1,
    title: "E-commerce Moderno",
    description: "Tienda en línea completa con carrito de compras, pagos y panel de administración",
    image: "/placeholder.svg?height=200&width=300&text=E-commerce",
    tags: ["React", "Next.js", "Stripe", "Tailwind"],
    link: "#",
  },
  {
    id: 2,
    title: "Dashboard Analítico",
    description: "Panel de control interactivo con visualizaciones de datos en tiempo real",
    image: "/placeholder.svg?height=200&width=300&text=Dashboard",
    tags: ["React", "D3.js", "Firebase", "Material UI"],
    link: "#",
  },
  {
    id: 3,
    title: "Aplicación de Gestión de Tareas",
    description: "Sistema de gestión de proyectos con funcionalidades colaborativas",
    image: "/placeholder.svg?height=200&width=300&text=Task+App",
    tags: ["React", "Redux", "Node.js", "MongoDB"],
    link: "#",
  },
]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sectionRef.current) {
      sectionRef.current.id = "servicios"
    }
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Mis Servicios</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Ofrezco soluciones web completas utilizando las tecnologías más modernas
          </p>
        </div>

        {/* Skills */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {skills.map((skill) => (
            <Card key={skill.id} className="border-t-4 border-t-primary">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{skill.icon}</div>
                <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Projects */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-10">Proyectos Destacados</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden h-full flex flex-col">
                <div className="aspect-video bg-gray-200 dark:bg-gray-800">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button variant="outline" asChild className="w-full">
                    <a href={project.link} className="flex items-center justify-center gap-2">
                      Ver proyecto <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
