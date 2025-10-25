import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function DomainPage() {
  const sections = [
    {
      title: "Literature Survey",
      content:
        "Comprehensive review of existing research and publications in the field. We analyzed over 50 academic papers and industry reports to understand the current state of the art and identify gaps in existing solutions.",
    },
    {
      title: "Research Gap",
      content:
        "Identified critical gaps in current solutions that our research addresses. The existing approaches lack integration, scalability, and user-centric design principles that our solution provides.",
    },
    {
      title: "Research Problem",
      content:
        "The primary problem we are solving is the inefficiency and lack of integration in current systems. Our research focuses on creating a unified, scalable solution that addresses these challenges.",
    },
    {
      title: "Research Objectives",
      content:
        "Our main objectives are to develop an innovative solution, validate its effectiveness, and demonstrate its practical applicability. We aim to contribute to the field through both theoretical insights and practical implementations.",
    },
    {
      title: "Methodology",
      content:
        "We employ a mixed-methods approach combining literature review, system design, implementation, and empirical evaluation. Our methodology ensures rigorous validation of our hypotheses and findings.",
    },
    {
      title: "Technologies Used",
      content:
        "We leverage modern technologies including Next.js, React, TypeScript, Tailwind CSS, and cloud-based services. These technologies enable us to build scalable, maintainable, and user-friendly solutions.",
    },
  ]

  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">Research Domain</h1>
            <p className="text-xl opacity-90">
              Comprehensive analysis of our research area, methodology, and technological approach
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Accordion type="single" collapsible className="space-y-4">
              {sections.map((section, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
                  <AccordionTrigger className="hover:no-underline py-4">
                    <h3 className="text-xl font-semibold text-left">{section.title}</h3>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-muted-foreground">{section.content}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
