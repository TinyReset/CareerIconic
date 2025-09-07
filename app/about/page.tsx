import { Target, Award, FileText, Zap } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-navy to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Revolutionizing Job Applications
              <span className="text-brand-teal block mt-2">With AI Automation</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              We're on a mission to help every job seeker create professional, ATS-optimized 
              documents that get them noticed by recruiters and land more interviews.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                At CareerEdge, we believe that everyone deserves a professionally written CV and cover letter, 
                regardless of their writing skills or budget. Our mission is to democratize access to 
                high-quality job application documents through AI automation.
              </p>
              <p className="text-lg text-gray-600">
                We're committed to helping job seekers overcome the barriers of ATS systems and 
                competitive job markets by providing affordable, professional document optimization 
                that levels the playing field.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-brand-teal mb-2">25K+</div>
                  <div className="text-gray-600">CVs Optimized</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-brand-navy mb-2">98%</div>
                  <div className="text-gray-600">ATS Pass Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-brand-teal mb-2">150+</div>
                  <div className="text-gray-600">Industries Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-brand-navy mb-2">3x</div>
                  <div className="text-gray-600">More Interviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We're Different */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why CareerEdge is Different</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've solved the biggest challenges in job application document creation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-brand-teal/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <FileText className="h-8 w-8 text-brand-teal" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Job-Specific</h3>
              <p className="text-gray-600">
                Every document is tailored to the exact job description, not generic templates.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-brand-navy/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Zap className="h-8 w-8 text-brand-navy" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your optimized documents in 24-48 hours, or same-day with express delivery.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">ATS-Optimized</h3>
              <p className="text-gray-600">
                Guaranteed to pass Applicant Tracking Systems with proper formatting and keywords.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="bg-red-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Affordable</h3>
              <p className="text-gray-600">
                Professional quality at a fraction of the cost of traditional career services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}