'use client'

import { useState, memo } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'

const Header = memo(function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center">
            <div className="h-8 w-8 bg-brand-navy rounded flex items-center justify-center text-white font-bold text-sm">CE</div>
            <span className="ml-2 text-2xl font-bold text-brand-navy">CareerEdge</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-600 hover:text-brand-navy transition-colors">Home</Link>
            <Link href="/features" className="text-gray-600 hover:text-brand-navy transition-colors">Features</Link>
            <Link href="/pricing" className="text-gray-600 hover:text-brand-navy transition-colors">Pricing</Link>
            <Link href="/about" className="text-gray-600 hover:text-brand-navy transition-colors">About</Link>
            <Link href="/contact" className="text-gray-600 hover:text-brand-navy transition-colors">Contact</Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/upload" className="bg-brand-teal text-white px-6 py-2 rounded-lg hover:bg-brand-light-teal transition-colors">
              Upload CV
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-600 hover:text-brand-navy transition-colors">Home</Link>
              <Link href="/features" className="text-gray-600 hover:text-brand-navy transition-colors">Features</Link>
              <Link href="/pricing" className="text-gray-600 hover:text-brand-navy transition-colors">Pricing</Link>
              <Link href="/about" className="text-gray-600 hover:text-brand-navy transition-colors">About</Link>
              <Link href="/contact" className="text-gray-600 hover:text-brand-navy transition-colors">Contact</Link>
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <Link href="/upload" className="bg-brand-teal text-white px-6 py-2 rounded-lg hover:bg-brand-light-teal transition-colors text-center">
                  Upload CV
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
})

export default Header