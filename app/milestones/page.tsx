import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { CheckCircle2, Clock } from "lucide-react"

export default function MilestonesPage() {
  const milestones = [
    {
      title: "Project Proposal",
      date: "September 2024",
      marks: "20/20",
      status: "completed",
      description: "Initial project proposal submission with problem statement, objectives, and methodology.",
    },
    {
      title: "Progress Presentation 1",
      date: "November 2024",
      marks: "25/25",
      status: "completed",
      description: "First progress presentation showcasing literature review and initial design concepts.",
    },
    {
      title: "Progress Presentation 2",
      date: "September 2025",
      marks: "25/25",
      status: "completed",
      description: "Second progress presentation demonstrating prototype implementation and testing results.",
    },
    {
      title: "Final Assessment",
      date: "October 2025",
      marks: "Pending",
      status: "upcoming",
      description: "Final project submission with complete implementation, documentation, and evaluation.",
    },
    {
      title: "Final Viva",
      date: "October 2025",
      marks: "Pending",
      status: "upcoming",
      description: "Oral examination and defense of the research project before the evaluation panel.",
    },
  ]

  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">Project Milestones</h1>
            <p className="text-xl opacity-90">Track our progress through key project assessments and deliverables</p>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <Card key={index} className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {milestone.status === "completed" ? (
                        <CheckCircle2 className="text-primary" size={24} />
                      ) : (
                        <Clock className="text-muted-foreground" size={24} />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                        <h3 className="text-xl font-semibold">{milestone.title}</h3>
                        <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                          {milestone.marks}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{milestone.date}</p>
                      <p className="text-foreground">{milestone.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
