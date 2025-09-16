'use client'

import { Meteors } from "@/components/ui/meteors"

import { useState } from "react"

const Page = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted (frontend only):", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <div className="relative min-h-screen bg-gray-900">
      {/* Fullscreen meteors behind everything */}
      <Meteors number={50} />

      {/* Foreground content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div
          className="w-full max-w-lg rounded-2xl border p-8 shadow-xl
                     bg-black/30 border-white/10 backdrop-blur-md"
        >
          <h2 className="mb-6 text-center text-2xl font-bold text-white">
            Contact Us
          </h2>

          {submitted ? (
            <p className="text-center text-green-400">
              ✅ Thanks for reaching out! (Demo only, no backend)
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-transparent p-3 text-gray-100 placeholder-gray-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-transparent p-3 text-gray-100 placeholder-gray-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />

              <textarea
                name="message"
                rows={4}
                placeholder="Your message..."
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-transparent p-3 text-gray-100 placeholder-gray-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:ring-offset-transparent"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Page
