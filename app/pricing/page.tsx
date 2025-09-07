import { Check, ArrowRight, Star, Clock, FileText, Linkedin } from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Reusable pricing card with equal heights, aligned CTA, and a11y focus styles
function PricingCard({
  badgeLabel,
  badgeClass,
  title,
  subtitle,
  price,
  ctaHref,
  ctaLabel,
  ctaClass,
  features,
  highlight,
  ribbon,
}: {
  badgeLabel: string
  badgeClass: string
  title: string
  subtitle: string
  price: string
  ctaHref: string
  ctaLabel: string
  ctaClass: string
  features: string[]
  highlight?: boolean
  ribbon?: React.ReactNode
}) {
  return (
    <div
      className={[
        'group bg-white rounded-2xl p-6 shadow-lg relative flex flex-col h-full transition-all duration-200 ease-out',
        'hover:shadow-xl hover:-translate-y-0.5 focus-within:shadow-xl focus-within:-translate-y-0.5',
        highlight ? 'ring-2 ring-brand-teal shadow-xl' : '',
      ].join(' ')}
      aria-label={`${title} plan card`}
    >
      {ribbon && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">{ribbon}</div>
      )}

      {/* Header */}
      <div className="text-center">
        <div className={`${badgeClass} text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4`}> 
          {badgeLabel}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{subtitle}</p>
        <div className="mb-2">
          <span className="text-3xl font-bold text-gray-900">{price}</span>
        </div>
      </div>

      {/* Features grow to fill, keeping buttons aligned */}
      <ul className="space-y-3 mt-4 flex-1">
        {features.map((f, i) => (
          <li key={i} className="flex items-start">
            <Check className="h-4 w-4 text-green-500 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span className="text-gray-700 text-sm">{f}</span>
          </li>
        ))}
      </ul>

      {/* CTA pinned to bottom consistently */}
      <div className="mt-6">
        <Link
          href={ctaHref}
          className={`w-full py-3 px-4 rounded-lg transition-colors inline-block text-center text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-teal ring-offset-white ${ctaClass}`}
          aria-label={ctaLabel}
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  )
}

// Reusable addon card with equal heights, aligned CTA, hover lift & focus ring
function AddonCard({
  icon, title, price, description, buttonLabel, buttonClass = 'bg-blue-600 hover:bg-blue-700', badge,
}: {
  icon: React.ReactNode
  title: string
  price: string
  description: string
  buttonLabel: string
  buttonClass?: string
  badge?: React.ReactNode
}) {
  return (
    <div className="group relative bg-white rounded-xl shadow-lg p-6 text-center h-full flex flex-col transition-all duration-200 ease-out hover:shadow-xl hover:-translate-y-0.5 focus-within:shadow-xl focus-within:-translate-y-0.5">
      {badge && <div className="absolute -top-2 -right-2">{badge}</div>}
      <div className="mx-auto mb-4" aria-hidden>{icon}</div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 mb-2">{price}</p>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      <button
        className={`w-full text-white py-2 px-4 rounded-lg transition-colors text-sm mt-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-teal ring-offset-white ${buttonClass}`}
        aria-label={`${buttonLabel} - ${title}`}
      >
        {buttonLabel}
      </button>
    </div>
  )
}

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-navy to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional CV & Cover Letter
              <span className="text-brand-teal block mt-2">Packages</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Choose the perfect package for your job search needs. All packages include 
              ATS optimization and professional formatting.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-6 items-stretch">
            <PricingCard
              badgeLabel="STARTER"
              badgeClass="bg-green-100 text-green-800"
              title="Polished CV Rewrite"
              subtitle="Best for job seekers who just need a strong CV refresh"
              price="€4.99"
              ctaHref="/upload?plan=starter"
              ctaLabel="Get Started →"
              ctaClass="bg-gray-900 hover:bg-gray-800 text-white"
              features={[
                'AI-powered CV rewrite tailored to your job description',
                'Optimized for clarity and professionalism',
                'ATS-friendly formatting for recruiter software',
              ]}
            />

            <PricingCard
              badgeLabel="STANDARD"
              badgeClass="bg-blue-100 text-blue-800"
              title="CV + Cover Letter"
              subtitle="Best for applicants who want to apply with confidence"
              price="€7.99"
              ctaHref="/upload?plan=standard"
              ctaLabel="Choose Standard →"
              ctaClass="bg-blue-600 hover:bg-blue-700 text-white"
              features={[
                'Everything in Starter plus:',
                'Tailored cover letter (180–250 words)',
                'Professional tone and structure',
                'Delivered alongside your optimized CV',
              ]}
            />

            <PricingCard
              highlight
              badgeLabel="PREMIUM"
              badgeClass="bg-purple-100 text-purple-800"
              title="Career-Ready Bundle"
              subtitle="Perfect for ambitious professionals in competitive job markets"
              price="€14.99"
              ctaHref="/upload?plan=premium"
              ctaLabel="Upgrade to Premium →"
              ctaClass="bg-brand-teal hover:bg-brand-light-teal text-white"
              features={[
                'Everything in Standard plus:',
                'Advanced AI optimization using stronger model',
                'ATS keyword optimization for maximum visibility',
                'Persuasive, tailored cover letter for high-impact roles',
              ]}
              ribbon={
                <span className="bg-brand-teal text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center shadow-md">
                  <Star className="h-3 w-3 mr-1" aria-hidden /> Most Popular
                </span>
              }
            />

            <PricingCard
              badgeLabel="EXECUTIVE"
              badgeClass="bg-yellow-100 text-yellow-800"
              title="All-Inclusive Career Suite"
              subtitle="For senior leaders & executives who need the edge"
              price="€24.99"
              ctaHref="/upload?plan=executive"
              ctaLabel="Go Executive →"
              ctaClass="bg-yellow-600 hover:bg-yellow-700 text-white"
              features={[
                'Everything in Premium plus:',
                'Layout & design guidance for standout CV format',
                'Priority processing (fast-tracked delivery)',
                'Recommended for executive and leadership roles',
              ]}
            />
          </div>

          {/* Add-ons Section */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Add-ons (Optional Extras)</h2>
              <p className="text-lg text-gray-600">Stackable on any package to enhance your job application</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              <AddonCard
                icon={<FileText className="h-8 w-8 text-blue-600" aria-hidden />}
                title="Extra Cover Letter"
                price="€2.99"
                description="A second tailored letter for another role or application"
                buttonLabel="Add to Cart"
              />

              <AddonCard
                icon={<Clock className="h-8 w-8 text-orange-600" aria-hidden />}
                title="One-Day Delivery"
                price="€3.99"
                description="Fast-track delivery in just 24 hours"
                buttonLabel="Add to Cart"
                buttonClass="bg-orange-600 hover:bg-orange-700"
              />

              <AddonCard
                icon={<FileText className="h-8 w-8 text-green-600" aria-hidden />}
                title="Editable Word File"
                price="€4.99"
                description="Get your documents in .docx for easy editing"
                buttonLabel="Add to Cart"
                buttonClass="bg-green-600 hover:bg-green-700"
              />

              <div className="group bg-gradient-to-br from-brand-teal to-brand-light-teal rounded-xl shadow-xl p-6 text-center text-white relative h-full flex flex-col transition-all duration-200 ease-out hover:shadow-2xl hover:-translate-y-0.5 focus-within:shadow-2xl focus-within:-translate-y-0.5">
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">RECOMMENDED</div>
                <div className="mx-auto mb-4"><Linkedin className="h-8 w-8 text-white" aria-hidden /></div>
                <h3 className="font-semibold mb-1">LinkedIn Optimization</h3>
                <p className="text-2xl font-bold mb-2">€10.00</p>
                <p className="text-blue-100 text-sm mb-4">AI-crafted LinkedIn profile revamp</p>
                <button className="w-full bg-white text-brand-teal py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors text-sm font-semibold mt-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-teal ring-offset-brand-teal/10">Boost LinkedIn Too</button>
                <div className="mt-4 text-xs text-blue-100">
                  <p>Headline, About, Skills optimization</p>
                  <p>Keyword suggestions & visibility tips</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Package Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Compare All Packages</h2>
            <p className="text-xl text-gray-600">Find the perfect fit for your career goals and budget</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white rounded-xl shadow-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-6 font-semibold text-gray-900">Features</th>
                  <th className="text-center p-6 font-semibold text-gray-900">Starter<br/><span className="text-sm font-normal text-gray-600">€4.99</span></th>
                  <th className="text-center p-6 font-semibold text-gray-900">Standard<br/><span className="text-sm font-normal text-gray-600">€7.99</span></th>
                  <th className="text-center p-6 font-semibold text-gray-900 bg-brand-teal/10">Premium<br/><span className="text-sm font-normal text-gray-600">€14.99</span></th>
                  <th className="text-center p-6 font-semibold text-gray-900">Executive<br/><span className="text-sm font-normal text-gray-600">€24.99</span></th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-6 font-medium text-gray-900">AI-powered CV rewrite</td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center bg-brand-teal/5"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                </tr>
                <tr className="border-t bg-gray-25">
                  <td className="p-6 font-medium text-gray-900">ATS optimization</td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center bg-brand-teal/5"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                </tr>
                <tr className="border-t">
                  <td className="p-6 font-medium text-gray-900">Tailored cover letter</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center bg-brand-teal/5"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                </tr>
                <tr className="border-t bg-gray-25">
                  <td className="p-6 font-medium text-gray-900">Advanced AI optimization</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center bg-brand-teal/5"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                </tr>
                <tr className="border-t">
                  <td className="p-6 font-medium text-gray-900">ATS keyword optimization</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center bg-brand-teal/5"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                </tr>
                <tr className="border-t bg-gray-25">
                  <td className="p-6 font-medium text-gray-900">Layout & design guidance</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center bg-brand-teal/5">—</td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                </tr>
                <tr className="border-t">
                  <td className="p-6 font-medium text-gray-900">Priority processing</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center bg-brand-teal/5">—</td>
                  <td className="p-6 text-center"><Check className="h-5 w-5 text-green-500 mx-auto" aria-hidden /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Job Applications?</h2>
          <p className="text-xl text-blue-100 mb-8">Join thousands of job seekers who've landed interviews with CareerEdge-optimized documents.</p>
          <Link href="/upload" className="inline-flex items-center bg-brand-teal text-white px-8 py-4 rounded-lg font-semibold hover:bg-brand-light-teal transition-all transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-teal ring-offset-brand-navy">
            Start Your CV Transformation
            <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
          </Link>
          <p className="text-blue-200 text-sm mt-4">Fast delivery • ATS-optimized • Money-back guarantee</p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
