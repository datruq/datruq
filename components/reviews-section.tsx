"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "María García",
    role: "CEO, TechStart",
    content:
      "Trabajar con este desarrollador fue una experiencia excepcional. Entregó nuestro sitio web antes de lo previsto y superó todas nuestras expectativas. Su atención al detalle y conocimiento técnico son impresionantes.",
    rating: 5,
    avatar: "MG",
  },
  {
    id: 2,
    name: "Carlos Rodríguez",
    role: "Director de Marketing, InnovaDigital",
    content:
      "Nuestra tienda en línea ha visto un aumento del 40% en conversiones desde que rediseñó nuestra interfaz. Su enfoque en la experiencia del usuario y rendimiento ha sido clave para nuestro éxito.",
    rating: 5,
    avatar: "CR",
  },
  {
    id: 3,
    name: "Laura Martínez",
    role: "Fundadora, CreativeLab",
    content:
      "Encontró soluciones creativas a problemas complejos durante todo el proyecto. Su capacidad para traducir nuestras ideas en una plataforma funcional y atractiva fue exactamente lo que necesitábamos.",
    rating: 5,
    avatar: "LM",
  },
]

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (sectionRef.current) {
      sectionRef.current.id = "reviews"
    }
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-amber-50/50 dark:bg-amber-950/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Lo que dicen mis clientes</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            He tenido el privilegio de trabajar con clientes increíbles que confían en mi trabajo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="h-full">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < testimonial.rating ? "fill-amber-600 text-amber-600" : "text-gray-300"}`}
                    />
                  ))}
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">"{testimonial.content}"</p>

                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`/placeholder.svg?height=40&width=40&text=${testimonial.avatar}`} />
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
