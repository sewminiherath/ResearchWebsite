'use client';

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Play, Download, X } from "lucide-react"
import { staticPresentations, type StaticPresentation } from "@/data/static-data";

export default function PresentationsPage() {
  const presentations = staticPresentations;

  const handleDownload = (presentation: StaticPresentation) => {
    // For static files, we'll use direct links
    const link = document.createElement('a');
    link.href = presentation.file_path;
    link.download = presentation.original_filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">Presentations</h1>
            <p className="text-xl opacity-90">View and download research presentations</p>
          </div>
        </section>

        {/* Presentations Grid */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {presentations.length === 0 ? (
              <div className="text-center py-12">
                <Play className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Presentations Found</h3>
                <p className="text-muted-foreground">No presentations have been uploaded yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {presentations.map((presentation) => (
                  <Card key={presentation.id} className="p-6 hover:shadow-lg transition-shadow flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Play className="text-primary" size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground">{presentation.type}</p>
                        <p className="text-xs text-muted-foreground">{presentation.size}</p>
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2 flex-1">{presentation.title}</h3>
                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-muted-foreground">
                        {new Date(presentation.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {presentation.slides} slides
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleDownload(presentation)}
                        className="flex items-center justify-center gap-2 flex-1 bg-primary text-primary-foreground py-2 rounded-lg hover:shadow-md transition-shadow font-medium"
                      >
                        <Download size={18} />
                        Download
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}