import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { staticTeamMembers, type StaticTeamMember } from "@/data/static-data";

export default function AboutPage() {
  const teamMembers = staticTeamMembers.filter(member => member.is_active);

  const getImageUrl = (member: StaticTeamMember) => {
    if (member.image_path) {
      return member.image_path;
    }
    return null;
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl opacity-90">Meet our research team and learn about our project</p>
          </div>
        </section>

        {/* Project Overview */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Research Project Overview</h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed text-justify">
                The Anuradhapura Atamasthana VR project uses Virtual Reality to preserve and share Sri Lanka's sacred heritage through immersive, interactive experiences. It combines spiritual practice, cultural education, and modern technology by recreating sites like the Ruwanweli Maha Seya in high fidelity and integrating a Bio-Spiritual Resonance Tracker (BSRT) to measure heart rate and meditation effects. The project emphasizes a user-friendly, culturally sensitive interface, multilingual AI chatbot guidance for interactive learning, and optimized 3D models for smooth performance. Altogether, it creates a holistic system that blends culture, spirituality, and technology to promote global cultural understanding, wellness, and historical preservation.
              </p>
            </div>

          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Our Team</h2>
              <p className="text-xl text-muted-foreground">
                Meet the dedicated researchers behind this project
              </p>
            </div>

            {teamMembers.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No team members found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {teamMembers.map((member) => (
                  <Card key={member.id} className="p-6 text-center hover:shadow-lg transition-shadow">
                    <div className="mb-6">
                      {getImageUrl(member) ? (
                        <img
                          src={getImageUrl(member)!}
                          alt={member.name}
                          className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                        />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <span className="text-2xl font-bold text-primary">
                            {getInitials(member.name)}
                          </span>
                        </div>
                      )}
                      <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                      <Badge variant="secondary" className="mb-4">
                        {member.role}
                      </Badge>
                      <p className="text-sm text-muted-foreground mb-4">
                        {member.bio}
                      </p>
                      <a
                        href={`mailto:${member.email}`}
                        className="text-primary hover:underline text-sm"
                      >
                        {member.email}
                      </a>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  We are committed to advancing the field of artificial intelligence in healthcare through 
                  rigorous research, innovative solutions, and collaborative partnerships.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Develop cutting-edge AI solutions for healthcare</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Foster interdisciplinary collaboration</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Contribute to scientific knowledge</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Train the next generation of researchers</span>
                  </li>
                </ul>
              </div>
              <div className="bg-muted/50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Research Focus Areas</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Cultural Heritage Preservation through VR</h4>
                    <p className="text-sm text-muted-foreground">
                      Exploring how Virtual Reality can digitally preserve and recreate sacred heritage sites like the Anuradhapura Atamasthana to provide global accessibility and promote cultural education.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Biofeedback and Meditation Integration (BSRT System)</h4>
                    <p className="text-sm text-muted-foreground">
                      Investigating the use of biometric sensors such as heart rate and HRV trackers in VR meditation to measure and visualize users' physiological and emotional states before and after meditation.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">User Interface (UI) and User Experience (UX) Optimization in VR</h4>
                    <p className="text-sm text-muted-foreground">
                      Designing and evaluating user-friendly, culturally inclusive interfaces that enhance usability, accessibility, and immersion for both local and international audiences.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">AI Chatbot and 3D Performance Optimization in Immersive Environments</h4>
                    <p className="text-sm text-muted-foreground">
                      Implementing multilingual AI chatbots for interactive cultural storytelling and analyzing 3D model optimization techniques to maintain high visual quality with smooth VR performance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}