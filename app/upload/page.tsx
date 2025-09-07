'use client'

import { useState } from 'react'
import { Upload, FileText, Zap, CheckCircle, ArrowRight } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function UploadPage() {
  const [selectedPlan, setSelectedPlan] = useState('premium')
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [jobDescription, setJobDescription] = useState('')
  const [addOns, setAddOns] = useState({
    extraCoverLetter: false,
    oneDayDelivery: false,
    editableWord: false,
    linkedinOptimization: false
  })

  const plans = {
    starter: { name: 'Starter', price: 4.99, color: 'green' },
    standard: { name: 'Standard', price: 7.99, color: 'blue' },
    premium: { name: 'Premium', price: 14.99, color: 'teal' },
    executive: { name: 'Executive', price: 24.99, color: 'yellow' }
  }

  const addOnPrices = {
    extraCoverLetter: 2.99,
    oneDayDelivery: 3.99,
    editableWord: 4.99,
    linkedinOptimization: 10.00
  }

  const calculateTotal = () => {
    let total = plans[selectedPlan as keyof typeof plans].price
    Object.entries(addOns).forEach(([key, selected]) => {
      if (selected) {
        total += addOnPrices[key as keyof typeof addOnPrices]
      }
    })
    return total.toFixed(2)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setCvFile(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!cvFile || !jobDescription.trim()) {
      alert('Please upload your CV and provide a job description.')
      return
    }
    
    // Handle form submission
    console.log('Order submitted:', {
      plan: selectedPlan,
      file: cvFile.name,
      jobDescription: jobDescription.substring(0, 100) + '...',
      addOns,
      total: calculateTotal()
    })
    
    alert(`Order submitted! Total: €${calculateTotal()}. You'll receive your optimized documents within 24-48 hours.`)
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-navy to-blue-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Upload Your CV &
            <span className="text-brand-teal block mt-2">Get Started</span>
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Transform your job applications in just a few clicks. Upload your CV, 
            select your package, and let our AI do the rest.
          </p>
        </div>
      </section>

      {/* Upload Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
            
            {/* Left Column - Upload & Job Description */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* CV Upload */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Upload className="h-6 w-6 text-brand-teal mr-3" />
                  Step 1: Upload Your Current CV
                </h2>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-brand-teal transition-colors">
                  <input
                    type="file"
                    id="cv-upload"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label htmlFor="cv-upload" className="cursor-pointer">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    {cvFile ? (
                      <div>
                        <p className="text-lg font-semibold text-brand-teal mb-2">✅ {cvFile.name}</p>
                        <p className="text-gray-600">Click to upload a different file</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-lg font-semibold text-gray-900 mb-2">Click to upload your CV</p>
                        <p className="text-gray-600">Supports PDF, Word, and text files</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Job Description */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <FileText className="h-6 w-6 text-brand-navy mr-3" />
                  Step 2: Paste the Job Description
                </h2>
                
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job description here. Include requirements, responsibilities, and any specific skills mentioned. The more detail you provide, the better we can tailor your documents."
                  className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent resize-none"
                  required
                />
                <p className="text-sm text-gray-500 mt-2">
                  💡 Tip: Include the complete job posting for best results
                </p>
              </div>
            </div>

            {/* Right Column - Package Selection & Order Summary */}
            <div className="space-y-8">
              
              {/* Package Selection */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Zap className="h-6 w-6 text-brand-teal mr-3" />
                  Step 3: Choose Your Package
                </h2>
                
                <div className="space-y-4">
                  {Object.entries(plans).map(([key, plan]) => (
                    <label key={key} className="block">
                      <input
                        type="radio"
                        name="plan"
                        value={key}
                        checked={selectedPlan === key}
                        onChange={(e) => setSelectedPlan(e.target.value)}
                        className="sr-only"
                      />
                      <div className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedPlan === key 
                          ? 'border-brand-teal bg-brand-teal/5' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                            <p className="text-sm text-gray-600">
                              {key === 'starter' && 'CV rewrite only'}
                              {key === 'standard' && 'CV + cover letter'}
                              {key === 'premium' && 'Advanced AI + proofreading'}
                              {key === 'executive' && 'Premium + priority delivery'}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-gray-900">€{plan.price}</p>
                            {key === 'premium' && (
                              <span className="text-xs bg-brand-teal text-white px-2 py-1 rounded">Most Popular</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Add-ons */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Optional Add-ons</h3>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={addOns.extraCoverLetter}
                        onChange={(e) => setAddOns({...addOns, extraCoverLetter: e.target.checked})}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900">Extra Cover Letter</p>
                        <p className="text-sm text-gray-600">Second tailored letter</p>
                      </div>
                    </div>
                    <span className="font-semibold text-gray-900">€2.99</span>
                  </label>

                  <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={addOns.oneDayDelivery}
                        onChange={(e) => setAddOns({...addOns, oneDayDelivery: e.target.checked})}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900">One-Day Delivery</p>
                        <p className="text-sm text-gray-600">24-hour turnaround</p>
                      </div>
                    </div>
                    <span className="font-semibold text-gray-900">€3.99</span>
                  </label>

                  <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={addOns.editableWord}
                        onChange={(e) => setAddOns({...addOns, editableWord: e.target.checked})}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900">Editable Word File</p>
                        <p className="text-sm text-gray-600">Documents in .docx format</p>
                      </div>
                    </div>
                    <span className="font-semibold text-gray-900">€4.99</span>
                  </label>

                  <label className="flex items-center justify-between p-3 border-2 border-brand-teal rounded-lg hover:bg-brand-teal/5 cursor-pointer">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={addOns.linkedinOptimization}
                        onChange={(e) => setAddOns({...addOns, linkedinOptimization: e.target.checked})}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900">LinkedIn Optimization</p>
                        <p className="text-sm text-brand-teal font-medium">⭐ Recommended</p>
                      </div>
                    </div>
                    <span className="font-semibold text-gray-900">€10.00</span>
                  </label>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-700">{plans[selectedPlan as keyof typeof plans].name} Package</span>
                    <span className="font-semibold">€{plans[selectedPlan as keyof typeof plans].price}</span>
                  </div>
                  
                  {Object.entries(addOns).map(([key, selected]) => {
                    if (!selected) return null
                    const names = {
                      extraCoverLetter: 'Extra Cover Letter',
                      oneDayDelivery: 'One-Day Delivery',
                      editableWord: 'Editable Word File',
                      linkedinOptimization: 'LinkedIn Optimization'
                    }
                    return (
                      <div key={key} className="flex justify-between">
                        <span className="text-gray-700">{names[key as keyof typeof names]}</span>
                        <span className="font-semibold">€{addOnPrices[key as keyof typeof addOnPrices]}</span>
                      </div>
                    )
                  })}
                  
                  <div className="border-t pt-3 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-brand-teal">€{calculateTotal()}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!cvFile || !jobDescription.trim()}
                  className="w-full bg-brand-teal text-white py-4 px-6 rounded-lg font-semibold hover:bg-brand-light-teal transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Complete Order - €{calculateTotal()}
                </button>
                
                <p className="text-xs text-gray-500 text-center mt-4">
                  Secure payment • Money-back guarantee • Unlimited revisions
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Happens Next?
            </h2>
            <p className="text-xl text-gray-600">
              Here's exactly what you can expect after placing your order
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-brand-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-brand-teal">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">AI Analysis</h3>
              <p className="text-gray-600">
                Our AI analyzes your CV and the job description to identify optimization opportunities 
                and create a tailored rewrite strategy.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-brand-navy/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-brand-navy">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Professional Optimization</h3>
              <p className="text-gray-600">
                Expert writers review and refine the AI output, ensuring perfect grammar, 
                tone, and professional presentation.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Delivery & Support</h3>
              <p className="text-gray-600">
                Receive your optimized documents within 24-48 hours, with unlimited revisions 
                and ongoing support for 7 days.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}