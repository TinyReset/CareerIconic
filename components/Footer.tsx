import { Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="h-8 w-8 bg-brand-teal rounded flex items-center justify-center text-white font-bold text-sm">CE</div>
              <span className="ml-2 text-2xl font-bold">CareerEdge</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Professional CV and cover letter automation powered by AI. 
              ATS-optimized documents that get you noticed by recruiters.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-gray-300">
                <Mail className="h-4 w-4 mr-2" />
                <span>hello@careeredge.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="h-4 w-4 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="h-4 w-4 mr-2" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/features" className="text-gray-300 hover:text-brand-teal transition-colors">Features</Link></li>
              <li><Link href="/pricing" className="text-gray-300 hover:text-brand-teal transition-colors">Pricing</Link></li>
              <li><Link href="/upload" className="text-gray-300 hover:text-brand-teal transition-colors">Upload CV</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-brand-teal transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-brand-teal transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-gray-300 hover:text-brand-teal transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-brand-teal transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookies" className="text-gray-300 hover:text-brand-teal transition-colors">Cookie Policy</Link></li>
              <li><Link href="/security" className="text-gray-300 hover:text-brand-teal transition-colors">Security</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 CareerEdge. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-400 hover:text-brand-teal transition-colors">
                LinkedIn
              </Link>
              <Link href="#" className="text-gray-400 hover:text-brand-teal transition-colors">
                Twitter
              </Link>
              <Link href="#" className="text-gray-400 hover:text-brand-teal transition-colors">
                Facebook
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}