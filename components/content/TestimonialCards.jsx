import { Star, Quote } from "lucide-react"

export default function TestimonialCards() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      company: "TechStart Inc.",
      image: "/placeholder.svg?height=64&width=64",
      rating: 5,
      content:
        "This platform has completely transformed how we manage our projects. The intuitive interface and powerful features have increased our team productivity by 40%.",
      featured: true,
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Manager",
      company: "InnovateCorp",
      image: "/placeholder.svg?height=64&width=64",
      rating: 5,
      content:
        "The analytics and reporting features are outstanding. We can now make data-driven decisions faster than ever before.",
      featured: false,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Marketing Director",
      company: "GrowthLab",
      image: "/placeholder.svg?height=64&width=64",
      rating: 5,
      content:
        "Customer support is exceptional. They helped us migrate our entire workflow seamlessly. Highly recommended!",
      featured: false,
    },
    {
      id: 4,
      name: "David Thompson",
      role: "CTO",
      company: "DevSolutions",
      image: "/placeholder.svg?height=64&width=64",
      rating: 4,
      content:
        "Great integration capabilities and API documentation. Our development team was able to integrate it quickly.",
      featured: false,
    },
    {
      id: 5,
      name: "Lisa Wang",
      role: "Operations Manager",
      company: "StreamlineOps",
      image: "/placeholder.svg?height=64&width=64",
      rating: 5,
      content:
        "The automation features have saved us countless hours. What used to take days now happens automatically.",
      featured: false,
    },
    {
      id: 6,
      name: "James Miller",
      role: "Founder",
      company: "StartupHub",
      image: "/placeholder.svg?height=64&width=64",
      rating: 5,
      content: "As a startup, we needed something scalable and affordable. This platform grows with us perfectly.",
      featured: false,
    },
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${index < rating ? "text-yellow-400 fill-current" : "text-gray-300 dark:text-gray-600"}`}
      />
    ))
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">What Our Customers Say</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Don't just take our word for it. Here's what real customers have to say about their experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-sm border transition-all duration-200 hover:shadow-md ${
              testimonial.featured
                ? "border-blue-200 dark:border-blue-800 ring-2 ring-blue-100 dark:ring-blue-900"
                : "border-gray-200 dark:border-gray-700"
            }`}
          >
            {testimonial.featured && (
              <div className="absolute -top-3 left-4">
                <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">Featured</div>
              </div>
            )}

            <div className="p-6">
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="h-8 w-8 text-blue-600 dark:text-blue-400 opacity-50" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">{renderStars(testimonial.rating)}</div>

              {/* Content */}
              <blockquote className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div className="ml-4">
                  <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                  <div className="text-sm text-blue-600 dark:text-blue-400">{testimonial.company}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-12 text-center">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Join thousands of satisfied customers
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Start your free trial today and see why teams around the world choose our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Start Free Trial
            </button>
            <button className="bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-6 py-3 rounded-lg font-medium border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
              View All Reviews
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
