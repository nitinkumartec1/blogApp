import React from "react"
import { Link } from "react-router-dom"
import Logo from "../Logo"

function Footer() {
  const year = new Date().getFullYear()

  const linkClass = "text-base font-medium text-gray-900 hover:text-gray-700"

  return (
    <section className="relative overflow-hidden py-10 bg-gray-400 border-t-2 border-black">
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="-m-6 flex flex-wrap">
          {/* Logo + Copyright */}
          <div className="w-full p-6 md:w-1/2 lg:w-5/12">
            <div className="flex h-full flex-col justify-between">
              <div className="mb-4 inline-flex items-center">
                <Logo width="100px" />
              </div>
              <p className="text-sm text-gray-600">
                &copy; Copyright {year}. All Rights Reserved by DevUI.
              </p>
            </div>
          </div>

          {/* Company */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
              Company
            </h3>
            <ul className="space-y-4">
              <li><Link to="/" className={linkClass}>Features</Link></li>
              <li><Link to="/" className={linkClass}>Pricing</Link></li>
              <li><Link to="/" className={linkClass}>Affiliate Program</Link></li>
              <li><Link to="/" className={linkClass}>Press Kit</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
              Support
            </h3>
            <ul className="space-y-4">
              <li><Link to="/" className={linkClass}>Account</Link></li>
              <li><Link to="/" className={linkClass}>Help</Link></li>
              <li><Link to="/" className={linkClass}>Contact Us</Link></li>
              <li><Link to="/" className={linkClass}>Customer Support</Link></li>
            </ul>
          </div>

          {/* Legals */}
          <div className="w-full p-6 md:w-1/2 lg:w-3/12">
            <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
              Legals
            </h3>
            <ul className="space-y-4">
              <li><Link to="/" className={linkClass}>Terms &amp; Conditions</Link></li>
              <li><Link to="/" className={linkClass}>Privacy Policy</Link></li>
              <li><Link to="/" className={linkClass}>Licensing</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Footer
