"use client"

import { useState } from "react"
import Image from "next/image"

const furnitureItems = [
  {
    id: 1,
    name: "Modern Dining Set",
    image: "/modern-wooden-dining-table-and-chairs.jpg",
  },
  {
    id: 2,
    name: "Executive Desk",
    image: "/luxury-wooden-executive-office-desk.jpg",
  },
  {
    id: 3,
    name: "Bedroom Collection",
    image: "/elegant-wooden-bedroom-furniture.jpg",
  },
  {
    id: 4,
    name: "Living Room Sofa",
    image: "/premium-wooden-frame-sofa-with-upholstery.jpg",
  },
  {
    id: 5,
    name: "Kitchen Cabinets",
    image: "/custom-wooden-kitchen-cabinets-modern-design.jpg",
  },
  {
    id: 6,
    name: "Custom Shelving",
    image: "/wooden-floating-shelves-interior-design.jpg",
  },
]

export default function FurnitureGallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="furniture" className="py-16 md:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Furniture Gallery</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our exquisite collection of handcrafted furniture pieces.
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {furnitureItems.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-lg h-64 md:h-72 cursor-pointer group"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                fill
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredId === item.id ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="text-center">
                  <h3 className="text-white text-xl font-bold mb-4">{item.name}</h3>
                  <button className="px-6 py-2 bg-primary hover:bg-accent text-white rounded-lg transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
