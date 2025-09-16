import Link from 'next/link'
import React from 'react'

type FooterProps = {
  /** If true, footer will be fixed to the bottom of the viewport. If you prefer a normal flow footer, remove this or pass false. */
  sticky?: boolean
}

export default function Footer({ sticky = false }: FooterProps) {
  return (
    <footer
      className={`w-full ${sticky ? 'fixed bottom-0 left-0' : ''} bg-black  text-white`} 
      aria-label="Site footer"
      role="contentinfo"
    >
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* About us */}
        <div>
          <h3 className="text-3xl font-semibold mb-3">About Us</h3>
          <p className="text-lg text-gray-300">
            {"2025 Music School — nurturing musicians of all ages with professional instructors, modern facilities, and a passion for performance."}
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-3xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-lg">
            <li>
              <Link href="/courses" className="text-gray-300 hover:text-white">Courses</Link>
            </li>
            <li>
              <Link href="/teachers" className="text-gray-300 hover:text-white">Teachers</Link>
            </li>
            <li>
              <Link href="/events" className="text-gray-300 hover:text-white">Events</Link>
            </li>
            <li>
              <Link href="/pricing" className="text-gray-300 hover:text-white">Pricing</Link>
            </li>
          </ul>
        </div>

        {/* Follow us */}
        <div>
          <h3 className="text-3xl font-semibold mb-3">Follow Us</h3>
          <div className="flex text-lg items-center space-x-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-gray-300 hover:text-white"
            >
              {/* Facebook SVG */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M22 12a10 10 0 10-11.5 9.9v-7H8.9v-2.9h1.6V9.5c0-1.6 1-2.5 2.4-2.5.7 0 1.4.1 1.4.1v1.6h-.8c-.8 0-1 0-1 1v1.2h1.7l-.3 2.9h-1.4v7A10 10 0 0022 12z" />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gray-300 hover:text-white"
            >
              {/* Instagram SVG */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="4" ry="4" strokeWidth="2"></rect>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" strokeWidth="2"></path>
                <path d="M17.5 6.5h.01" strokeWidth="2"></path>
              </svg>
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-gray-300 hover:text-white"
            >
              {/* YouTube SVG */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.9 3.5 12 3.5 12 3.5s-7.9 0-9.4.6A3 3 0 00.5 6.2 31.5 31.5 0 000 12a31.5 31.5 0 00.5 5.8 3 3 0 002.1 2.1c1.5.6 9.4.6 9.4.6s7.9 0 9.4-.6a3 3 0 002.1-2.1A31.5 31.5 0 0024 12a31.5 31.5 0 00-.5-5.8zM9.8 15.5V8.5l6.2 3.5-6.2 3.5z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-3xl font-semibold mb-3">Contact</h3>
          <address className="not-italic text-lg space-y-2 text-gray-300">
            <div>Khandauli,Agra</div>
            <div>
              <a href="tel:+1234567890" className="hover:text-white">
                +91 9639753716
              </a>
            </div>
            <div>
              <a href="mailto:info@musicschool.example" className="hover:text-white">
                shivamahaur714@gmail.com
              </a>
            </div>
          </address>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-4 text-center text-lg text-gray-400">
          {"2025 Music School all right reserved"}
        </div>
      </div>
    </footer>
  )
}
