import { ArrowRight, FileText, Zap, CheckCircle, Star, Upload, Download, Target } from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-navy via-blue-900 to-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              AI-Powered CV & Cover Letter
              <span className="text-brand-teal block mt-2">Automation</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto animate-fade-in">
              Transform your job applications with professionally rewritten CVs and tailored cover letters. 
              ATS-optimized documents that get you noticed by recruiters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link href="/upload" className="bg-brand-teal text-white px-8 py-4 rounded-lg font-semibold hover:bg-brand-light-teal transition-all transform hover:scale-105 flex items-center justify-center">
                Upload Your CV Now
                <Upload className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/pricing" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-navy transition-all flex items-center justify-center">
                View Pricing
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-teal">25K+</div>
                <div className="text-blue-200">CVs Rewritten</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-teal">98%</div>
                <div className="text-blue-200">ATS Pass Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-teal">24hrs</div>
                <div className="text-blue-200">Average Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How CareerEdge Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get professionally optimized documents in just 3 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-brand-teal/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Upload className="h-10 w-10 text-brand-teal" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">1. Upload Your CV</h3>
              <p className="text-gray-600">
                Upload your current CV and paste the job description you're targeting. 
                Our AI analyzes both to understand your goals.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-brand-navy/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-10 w-10 text-brand-navy" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">2. AI Optimization</h3>
              <p className="text-gray-600">
                Our advanced AI rewrites your CV with ATS-friendly keywords, improves formatting, 
                and creates a tailored cover letter that matches the role.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Download className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">3. Download & Apply</h3>
              <p className="text-gray-600">
                Receive your professionally optimized CV and cover letter, ready to submit. 
                Increase your chances of landing interviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose CareerEdge?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional document optimization that gives you the competitive edge
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-brand-teal/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-brand-teal" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">ATS Optimization</h3>
              <p className="text-gray-600">
                Our AI ensures your CV passes Applicant Tracking Systems with the right keywords, 
                formatting, and structure that recruiters' software can read.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-brand-navy/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <FileText className="h-8 w-8 text-brand-navy" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Tailored Content</h3>
              <p className="text-gray-600">
                Every CV and cover letter is customized to match the specific job description, 
                highlighting your most relevant skills and experience.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your optimized documents within 24-48 hours, or upgrade to express delivery 
                for same-day turnaround when you need it urgently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Example */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              See the CareerEdge Difference
            </h2>
            <p className="text-xl text-gray-600">
              Real examples of how our AI transforms ordinary CVs into interview-winning documents
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Before */}
            <div>
              <h3 className="text-2xl font-bold text-red-600 mb-6 text-center">❌ Before CareerEdge</h3>
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">John Smith</h4>
                  <p className="text-sm text-gray-600 mb-4">Email: john@email.com | Phone: 123-456-7890</p>
                  
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-800 mb-2">Experience</h5>
                    <div className="text-sm text-gray-600">
                      <p className="mb-2"><strong>Software Developer (2020-2023)</strong></p>
                      <p>• Worked on various projects</p>
                      <p>• Used different programming languages</p>
                      <p>• Collaborated with team members</p>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2">Skills</h5>
                    <p className="text-sm text-gray-600">Programming, teamwork, problem solving</p>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-red-600 font-medium">❌ Generic, vague descriptions</span>
                </div>
              </div>
            </div>

            {/* After */}
            <div>
              <h3 className="text-2xl font-bold text-green-600 mb-6 text-center">✅ After CareerEdge</h3>
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">John Smith</h4>
                  <p className="text-sm text-gray-600 mb-4">john.smith@email.com | +1 (123) 456-7890 | LinkedIn: /in/johnsmith</p>
                  
                  <div className="mb-4">
                    <h5 className="font-medium text-gray-800 mb-2">Professional Experience</h5>
                    <div className="text-sm text-gray-600">
                      <p className="mb-2"><strong>Full-Stack Software Developer | TechCorp (2020-2023)</strong></p>
                      <p>• Developed 15+ responsive web applications using React.js and Node.js, serving 50K+ users</p>
                      <p>• Optimized database queries reducing load times by 40% and improving user experience</p>
                      <p>• Led cross-functional team of 5 developers in agile environment, delivering projects 20% ahead of schedule</p>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2">Technical Skills</h5>
                    <p className="text-sm text-gray-600">JavaScript, React.js, Node.js, Python, SQL, Git, AWS, Agile/Scrum</p>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-green-600 font-medium">✅ ATS-optimized with quantified achievements</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              See how CareerEdge helped job seekers land their dream roles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6">
                "My old CV got zero responses. After using CareerEdge, I got 3 interview invitations 
                in the first week! The ATS optimization really works."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-brand-teal rounded-full flex items-center justify-center text-white font-semibold">
                  AM
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">Anna Martinez</div>
                  <div className="text-gray-600 text-sm">Marketing Manager</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6">
                "The cover letter was perfectly tailored to the job description. It highlighted 
                exactly what the employer was looking for. Got the job within 2 weeks!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-brand-navy rounded-full flex items-center justify-center text-white font-semibold">
                  DL
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">David Lee</div>
                  <div className="text-gray-600 text-sm">Software Engineer</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6">
                "As a senior executive, I needed something sophisticated. The Executive package 
                delivered a premium CV that perfectly represented my leadership experience."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  RT
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">Rachel Thompson</div>
                  <div className="text-gray-600 text-sm">VP of Operations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                ATS-Optimized for Maximum Impact
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our AI understands what Applicant Tracking Systems look for and optimizes 
                your documents to pass automated screening and catch recruiters' attention.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-teal mt-1 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Keyword Optimization</h4>
                    <p className="text-gray-600">Strategic placement of industry-specific keywords that ATS systems prioritize</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-teal mt-1 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Professional Formatting</h4>
                    <p className="text-gray-600">Clean, readable layouts that both ATS systems and human recruiters love</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-teal mt-1 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Quantified Achievements</h4>
                    <p className="text-gray-600">Transform vague descriptions into measurable accomplishments that impress</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="font-semibold text-gray-900 mb-4">✅ ATS Optimization Report</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Keyword Match</span>
                    <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded font-semibold">98%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Format Score</span>
                    <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded font-semibold">Perfect</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Readability</span>
                    <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded font-semibold">Excellent</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium">Interview Probability</span>
                    <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded font-semibold">High</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of job seekers who've transformed their applications with CareerEdge. 
            Start with our Starter package for just €4.99.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/upload" className="bg-brand-teal text-white px-8 py-4 rounded-lg font-semibold hover:bg-brand-light-teal transition-all transform hover:scale-105 flex items-center justify-center">
              Upload Your CV Now
              <Upload className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/pricing" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-navy transition-all">
              View All Packages
            </Link>
          </div>
          <p className="text-blue-200 text-sm mt-4">
            Fast delivery • ATS-optimized • Professional quality guaranteed
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}