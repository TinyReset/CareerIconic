import { ArrowRight, FileText, Zap, Target, CheckCircle, Upload, Download, Award } from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-navy to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Advanced CV & Cover Letter
              <span className="text-brand-teal block mt-2">Automation Features</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Discover how our AI-powered automation creates professional documents 
              that pass ATS systems and impress recruiters.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="bg-brand-teal/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-brand-teal" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">ATS Optimization Engine</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our advanced AI analyzes job descriptions and optimizes your CV with the exact 
                keywords and formatting that Applicant Tracking Systems prioritize.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="bg-brand-teal w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <div>
                    <strong className="text-gray-900">Keyword Matching:</strong>
                    <span className="text-gray-600 ml-1">Strategic placement of job-specific keywords for maximum ATS compatibility</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-brand-teal w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <div>
                    <strong className="text-gray-900">Format Optimization:</strong>
                    <span className="text-gray-600 ml-1">Clean, scannable layouts that both ATS systems and recruiters can easily read</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-brand-teal w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <div>
                    <strong className="text-gray-900">Section Structuring:</strong>
                    <span className="text-gray-600 ml-1">Proper heading hierarchy and content organization for optimal parsing</span>
                  </div>
                </li>
              </ul>
              <Link href="/upload" className="inline-flex items-center bg-brand-teal text-white px-6 py-3 rounded-lg hover:bg-brand-light-teal transition-colors">
                Try ATS Optimization
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="font-semibold text-gray-900 mb-4">✅ ATS Compatibility Report</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Keyword Density</span>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Optimal</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Format Score</span>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">98/100</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Readability</span>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Excellent</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium">Interview Probability</span>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">High</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-green-50 to-teal-100 p-8 rounded-2xl">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="font-semibold text-gray-900 mb-4">📨 Cover Letter Preview</h3>
                  <div className="space-y-4 text-sm text-gray-700">
                    <p className="italic">
                      "Dear Hiring Manager,
                    </p>
                    <p>
                      I am excited to apply for the Senior Software Engineer position at TechCorp. 
                      With 5+ years of experience in full-stack development and a proven track record 
                      of delivering scalable solutions...
                    </p>
                    <p>
                      In my previous role at InnovateTech, I led the development of a microservices 
                      architecture that reduced system downtime by 40% and improved user satisfaction 
                      scores by 25%...
                    </p>
                    <p className="italic">
                      Sincerely,<br/>
                      John Smith"
                    </p>
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-xs bg-brand-teal text-white px-2 py-1 rounded">Tailored to Job Description</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-brand-navy/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <FileText className="h-8 w-8 text-brand-navy" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Tailored Cover Letters</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our AI creates compelling, personalized cover letters that directly address 
                the job requirements and showcase your most relevant qualifications.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="bg-brand-navy w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <div>
                    <strong className="text-gray-900">Job-Specific Content:</strong>
                    <span className="text-gray-600 ml-1">Every letter is crafted to match the specific role and company</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-brand-navy w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <div>
                    <strong className="text-gray-900">Professional Tone:</strong>
                    <span className="text-gray-600 ml-1">Perfectly balanced professional language that engages without being generic</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-brand-navy w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <div>
                    <strong className="text-gray-900">Optimal Length:</strong>
                    <span className="text-gray-600 ml-1">180-250 words that capture attention without overwhelming busy recruiters</span>
                  </div>
                </li>
              </ul>
              <Link href="/upload" className="inline-flex items-center bg-brand-navy text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors">
                Get Your Cover Letter
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Complete Job Application Solution
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to create winning job applications that get results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <Upload className="h-12 w-12 text-brand-teal mb-6" />
              <h3 className="text-xl font-semibold mb-4">Easy Upload Process</h3>
              <p className="text-gray-600">
                Simply upload your current CV and paste the job description. Our AI handles the rest.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <Zap className="h-12 w-12 text-brand-navy mb-6" />
              <h3 className="text-xl font-semibold mb-4">AI-Powered Rewriting</h3>
              <p className="text-gray-600">
                Advanced language models transform your content into compelling, professional copy.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <Download className="h-12 w-12 text-green-600 mb-6" />
              <h3 className="text-xl font-semibold mb-4">Multiple Formats</h3>
              <p className="text-gray-600">
                Receive your documents in PDF format, with optional Word files for easy editing.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <Award className="h-12 w-12 text-yellow-500 mb-6" />
              <h3 className="text-xl font-semibold mb-4">Quality Guarantee</h3>
              <p className="text-gray-600">
                Professional proofreading and unlimited revisions ensure perfect results every time.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <Target className="h-12 w-12 text-red-500 mb-6" />
              <h3 className="text-xl font-semibold mb-4">Industry Expertise</h3>
              <p className="text-gray-600">
                Our AI understands industry-specific requirements across all sectors and experience levels.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <CheckCircle className="h-12 w-12 text-purple-600 mb-6" />
              <h3 className="text-xl font-semibold mb-4">Proven Results</h3>
              <p className="text-gray-600">
                98% ATS pass rate and significantly higher interview invitation rates for our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get More Interviews?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start with our Starter package for just €4.99 and see the difference professional 
            optimization makes to your job applications.
          </p>
          <Link href="/upload" className="inline-flex items-center bg-brand-teal text-white px-8 py-4 rounded-lg font-semibold hover:bg-brand-light-teal transition-all transform hover:scale-105">
            Upload Your CV Now
            <Upload className="ml-2 h-5 w-5" />
          </Link>
          <p className="text-blue-200 text-sm mt-4">
            24-48 hour delivery • Money-back guarantee • Unlimited revisions
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}