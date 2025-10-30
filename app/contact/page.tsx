import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl opacity-90">Get in touch with our research team</p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <a href="mailto:info@sliit.lk" className="text-primary hover:underline">
                  info@sliit.lk
                </a>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Phone className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Phone</h3>
                <p className="text-muted-foreground">(+94) 777685421</p>
              </Card>

              <Card className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-muted-foreground">Sri Lanka Institute of Information Technology</p>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="max-w-4xl mx-auto">
              <Card className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-center">Get in Touch</h2>
                <p className="text-muted-foreground mb-8 text-center">
                  Have questions about our research project? We'd love to hear from you.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Research Inquiries</h3>
                    <p className="text-muted-foreground mb-4">
                      For questions about our research methodology, findings, or collaboration opportunities, 
                      please contact our project supervisor.
                    </p>
                    <div className="space-y-2">
                      <p><strong>Mr. Ishara Gamage</strong></p>
                      <p className="text-muted-foreground">Project Supervisor</p>
                      <a href="mailto:info@sliit.lk" className="text-primary hover:underline">
                        info@sliit.lk
                      </a>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">General Information</h3>
                    <p className="text-muted-foreground mb-4">
                      For general questions about the project, media inquiries, or partnership opportunities, 
                      please use our main contact information.
                    </p>
                    <div className="space-y-2">
                      <p><strong>Mr. Nushkan Nizmi</strong></p>
                      <p className="text-muted-foreground">Project Co-Supervisor</p>
                      <a href="mailto:nushkan.n@sliit.lk" className="text-primary hover:underline">
                        nushkan.n@sliit.lk
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-muted/50 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Office Hours</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p><strong>Monday - Friday:</strong></p>
                      <p className="text-muted-foreground">9:00 AM - 4:00 PM</p>
                    </div>
                    <div>
                      <p><strong>Response Time:</strong></p>
                      <p className="text-muted-foreground">Within 24-48 hours</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}