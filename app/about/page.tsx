'use client';

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Mail, Phone, User } from "lucide-react"
import { useState, useEffect } from "react"

interface TeamMember {
  id: number;
  name: string;
  role: string;
  email?: string;
  phone?: string;
  bio?: string;
  image_path?: string;
  original_filename?: string;
  order_index: number;
  is_active: boolean;
}

export default function AboutPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const fetchTeamMembers = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/team-members');
      if (!response.ok) {
        throw new Error('Failed to fetch team members');
      }
      const data = await response.json();
      // Filter only active members
      setTeamMembers(data.filter((member: TeamMember) => member.is_active));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load team members');
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (member: TeamMember) => {
    if (member.image_path) {
      return `http://localhost:3001/uploads/members/${member.image_path.split('/').pop()}`;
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
            <p className="text-xl opacity-90">Meet the team behind this research project</p>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading team members...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500 mb-4">Error: {error}</p>
                <button 
                  onClick={fetchTeamMembers}
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90"
                >
                  Try Again
                </button>
              </div>
            ) : teamMembers.length === 0 ? (
              <div className="text-center py-12">
                <User className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Team Members Found</h3>
                <p className="text-muted-foreground">Team members will be displayed here once they are added.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {teamMembers.map((member) => (
                  <Card key={member.id} className="p-8 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-6">
                      {/* Member Photo or Initials */}
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        {getImageUrl(member) ? (
                          <img
                            src={getImageUrl(member)!}
                            alt={member.name}
                            className="w-16 h-16 rounded-full object-cover"
                            onError={(e) => {
                              // Fallback to initials if image fails to load
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = `<div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-2xl">${getInitials(member.name)}</div>`;
                              }
                            }}
                          />
                        ) : (
                          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-2xl">
                            {getInitials(member.name)}
                          </div>
                        )}
                      </div>

                      {/* Member Details */}
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                        <p className="text-primary font-semibold mb-4">{member.role}</p>
                        {member.bio && (
                          <p className="text-muted-foreground mb-6">{member.bio}</p>
                        )}
                        
                        {/* Contact Information */}
                        <div className="flex flex-col gap-2">
                          {member.email && (
                            <a 
                              href={`mailto:${member.email}`} 
                              className="flex items-center gap-2 text-primary hover:underline"
                            >
                              <Mail size={18} />
                              <span className="text-sm">{member.email}</span>
                            </a>
                          )}
                          {member.phone && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Phone size={18} />
                              <span className="text-sm">{member.phone}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Project Info */}
        <section className="py-20 bg-secondary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">Faculty of Computing, SLIIT</h2>
            <p className="text-lg text-muted-foreground mb-8">
              This research project is part of the final-year curriculum at the Faculty of Computing, Sri Lanka
              Institute of Information Technology. Our team is committed to delivering innovative solutions and
              contributing to the field of computing.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
