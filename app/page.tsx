'use client'

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, BookOpen, Target, Zap } from "lucide-react"
import { homePageContent } from "@/data/static-data"
import Image from "next/image"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-6 leading-tight text-justify text-slate-900 dark:text-slate-100">{homePageContent.title}</h1>
                <p className="text-xl text-slate-700 dark:text-slate-300 mb-8 leading-relaxed text-justify">
                  {homePageContent.abstract}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/domain"
                    className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
                  >
                    View Domain <ArrowRight size={20} />
                  </Link>
                  <Link
                    href="/milestones"
                    className="inline-flex items-center justify-center gap-2 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    See Milestones <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                  <div className="aspect-square relative rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-700">
                    <Image
                      src={homePageContent.hero_image_path}
                      alt={homePageContent.hero_image_alt}
                      fill
                      className="object-cover"
                      priority
                      onError={(e) => {
                        // Fallback to book icon if image fails to load
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    {/* Text Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl flex items-end p-6">
                      <p className="text-white text-lg font-medium leading-relaxed text-center">
                        {homePageContent.image_text_overlay}
                      </p>
                    </div>
                    <div className="absolute inset-0 bg-slate-200 dark:bg-slate-600 rounded-xl flex items-center justify-center" style={{display: 'none'}}>
                      <BookOpen size={120} className="opacity-40 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16 text-slate-900 dark:text-slate-100">Project Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: "Research Objectives",
                  description: "Clear goals and objectives guiding our research direction and methodology.",
                },
                {
                  icon: Zap,
                  title: "Modern Technologies",
                  description: "Leveraging cutting-edge technologies and best practices in computing.",
                },
                {
                  icon: BookOpen,
                  title: "Comprehensive Documentation",
                  description: "Detailed reports, presentations, and documentation of our findings.",
                },
              ].map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-8 hover:shadow-lg transition-shadow"
                  >
                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="text-slate-600 dark:text-slate-400" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-slate-100">{feature.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-50 dark:bg-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6 text-slate-900 dark:text-slate-100">Ready to Explore?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Dive into our research domain, track our progress through milestones, and review our comprehensive
              documentation.
            </p>
            <Link
              href="/domain"
              className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
            >
              Start Exploring <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
