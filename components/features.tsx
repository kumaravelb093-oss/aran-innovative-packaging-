"use client"

import { CheckCircle, Leaf, Zap } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "100% Biocompostable",
    description: "All products break down naturally without harming the environment",
  },
  {
    icon: Zap,
    title: "Cost Effective",
    description: "Competitive pricing without compromising on quality",
  },

  {
    icon: CheckCircle,
    title: "Custom Orders",
    description: "Tailored solutions for your specific business requirements",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 z-0"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=800&width=1600&query=green-nature-leaves-sustainable-background)",
          backgroundAttachment: "fixed",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-6">Why Choose Aran Innovative Packaging?</h2>
          <p className="text-emerald-700 text-lg max-w-3xl mx-auto leading-relaxed">
            Industry-leading eco-friendly solutions with proven quality and sustainability
          </p>
        </div>

        {/* Image cards row first */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="h-44 flex items-center justify-center">
              <img src="/compostable.jpg" alt="100% Biocompostable" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">100% Biocompostable</h3>
              <p className="text-emerald-600 text-base">Certified compostable materials that return safely to nature.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="h-44 flex items-center justify-center">
              <img src="/cycle.jpg" alt="Recycling" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">Recycling</h3>
              <p className="text-emerald-600 text-base">Designed for a sustainable cycle from use to compost.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="h-44 flex items-center justify-center">
              <img src="/eco.jpg" alt="Eco-Friendly" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">Eco-Friendly</h3>
              <p className="text-emerald-600 text-base">Low-impact solutions supporting greener operations.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="h-44 flex items-center justify-center">
              <img src="/badges/sustainable-round.png" alt="SUSTAINABLE" className="max-h-full max-w-full object-contain rounded-full" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">SUSTAINABLE</h3>
              <p className="text-emerald-600 text-base">Materials sourced responsibly from renewable resources.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="h-44 flex items-center justify-center p-4">
              <img src="/badges/fda-approved-round.png" alt="FDA Approved" className="max-h-full max-w-full object-contain rounded-full" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">FDA Approved</h3>
              <p className="text-emerald-600 text-base">Certified safe for food contact and consumer use.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="h-44 flex items-center justify-center p-4">
              <img src="/badges/quality-assured-stamp.jpg" alt="Quality Assured" className="max-h-full max-w-full object-contain rounded-full" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">Quality Assured</h3>
              <p className="text-emerald-600 text-base">Rigorous testing ensures consistent product excellence.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="h-44 flex items-center justify-center p-4">
              <img src="/cost-effective.jpg" alt="Cost Effective" className="max-h-full max-w-full object-contain rounded-full" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">Cost Effective</h3>
              <p className="text-emerald-600 text-base">Competitive pricing without compromising on quality.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="h-44 flex items-center justify-center p-4">
              <img src="/custom-orders.png" alt="Custom Orders" className="max-h-full max-w-full object-contain rounded-full" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-emerald-900 mb-2">Custom Orders</h3>
              <p className="text-emerald-600 text-base">Tailored solutions for your specific business requirements.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features
            .filter((f) => f.title !== "100% Biocompostable" && f.title !== "Cost Effective" && f.title !== "Custom Orders")
            .map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-block p-3 bg-gradient-to-br from-emerald-100 to-green-100 rounded-lg mb-5">
                    <Icon className="text-emerald-600" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-900 mb-2">{feature.title}</h3>
                  <p className="text-emerald-600 text-base">{feature.description}</p>
                </div>
              )
            })}
        </div>

        <div className="mt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-emerald-900 text-center mb-8">Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow">
              <img src="/iso.png" alt="ISO 17088" className="h-48 w-auto mb-3" />
            </div>
            <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow">
              <img src="/cpcb.webp" alt="CPCB" className="h-48 w-auto mb-3" />
            </div>
            <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow">
              <img src="/tnpcb.jpg" alt="TNPCB" className="h-48 w-auto mb-3" />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
