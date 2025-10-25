import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, BookOpen, Target, Zap } from "lucide-react"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="min-h-screen bg-gradient-to-br from-primary via-primary/95 to-accent text-primary-foreground flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Research Project Portfolio</h1>
                <p className="text-xl opacity-90 mb-8 leading-relaxed">
                  A creative and innovative solution to an open-ended computing problem. Explore our research journey
                  through domain analysis, milestones, and comprehensive documentation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/domain"
                    className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
                  >
                    View Domain <ArrowRight size={20} />
                  </Link>
                  <Link
                    href="/milestones"
                    className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors"
                  >
                    See Milestones <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="bg-primary-foreground/10 rounded-2xl p-8 backdrop-blur-sm border border-primary-foreground/20">
                  <div className="aspect-square bg-gradient-to-br from-primary-foreground/20 to-primary-foreground/5 rounded-xl flex items-center justify-center">
                    <BookOpen size={120} className="opacity-30" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">Project Highlights</h2>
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
                    className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Explore?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Dive into our research domain, track our progress through milestones, and review our comprehensive
              documentation.
            </p>
            <Link
              href="/domain"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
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
