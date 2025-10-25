'use client';

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Play, Download, X } from "lucide-react"
import { useState, useEffect } from "react"
import { useDownload } from '@/hooks/use-download';

interface Presentation {
  id: number;
  title: string;
  date: string;
  slides: string;
  file_path: string;
  original_filename: string;
  size: string;
  type: string;
}

export default function PresentationsPage() {
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedPresentation, setSelectedPresentation] = useState<Presentation | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const { downloadFile } = useDownload();

  useEffect(() => {
    fetchPresentations();
  }, []);

  const fetchPresentations = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/presentations');
      if (!response.ok) {
        throw new Error('Failed to fetch presentations');
      }
      const data = await response.json();
      setPresentations(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load presentations');
    } finally {
      setLoading(false);
    }
  };

  const handleView = (presentation: Presentation) => {
    setSelectedPresentation(presentation);
    setIsViewModalOpen(true);
  };

  const handleDownload = async (presentation: Presentation) => {
    await downloadFile(
      `http://localhost:3001/api/presentations/${presentation.id}/download`,
      presentation.original_filename
    );
  };

  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-bold mb-4">Presentations</h1>
            <p className="text-xl opacity-90">View and download our project presentations</p>
          </div>
        </section>

        {/* Presentations Grid */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading presentations...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500 mb-4">Error: {error}</p>
                <button 
                  onClick={fetchPresentations}
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90"
                >
                  Try Again
                </button>
              </div>
            ) : presentations.length === 0 ? (
              <div className="text-center py-12">
                <Play className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Presentations Found</h3>
                <p className="text-muted-foreground">No presentations have been uploaded yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {presentations.map((presentation) => (
                  <Card key={presentation.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative aspect-video bg-muted overflow-hidden group">
                      <img
                        src="/presentation-slide-proposal.jpg"
                        alt={presentation.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                        <button className="w-16 h-16 bg-primary rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors">
                          <Play className="text-primary-foreground ml-1" size={28} fill="currentColor" />
                        </button>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{presentation.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {new Date(presentation.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        {presentation.slides} slides • {presentation.size} • {presentation.type}
                      </p>
                      <div className="flex gap-3">
                        <button 
                          onClick={() => handleView(presentation)}
                          className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2 rounded-lg hover:shadow-md transition-shadow font-medium"
                        >
                          <Play size={18} />
                          View
                        </button>
                        <button 
                          onClick={() => handleDownload(presentation)}
                          className="flex-1 flex items-center justify-center gap-2 border border-primary text-primary py-2 rounded-lg hover:bg-primary/5 transition-colors font-medium"
                        >
                          <Download size={18} />
                          Download
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />

      {/* Presentation View Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{selectedPresentation?.title}</span>
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
            </DialogTitle>
          </DialogHeader>
          
          {selectedPresentation && (
            <div className="space-y-4">
              {/* Presentation Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Date:</span> {new Date(selectedPresentation.date).toLocaleDateString()}
                  </div>
                  <div>
                    <span className="font-medium">Slides:</span> {selectedPresentation.slides}
                  </div>
                  <div>
                    <span className="font-medium">Size:</span> {selectedPresentation.size}
                  </div>
                  <div>
                    <span className="font-medium">Type:</span> {selectedPresentation.type}
                  </div>
                </div>
              </div>

              {/* Presentation Preview/Viewer */}
              <div className="border rounded-lg p-4">
                <h3 className="font-medium mb-3">Presentation Preview</h3>
                
                {/* For PowerPoint files, we'll show a preview message */}
                {selectedPresentation.type === 'PPTX' || selectedPresentation.type === 'PPT' ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="h-8 w-8 text-blue-600" />
                    </div>
                    <h4 className="text-lg font-medium mb-2">PowerPoint Presentation</h4>
                    <p className="text-gray-600 mb-4">
                      This is a PowerPoint presentation with {selectedPresentation.slides} slides.
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      To view the full presentation, please download the file and open it with Microsoft PowerPoint or a compatible viewer.
                    </p>
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={() => handleDownload(selectedPresentation)}
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90"
                      >
                        <Download className="h-4 w-4" />
                        Download to View
                      </button>
                    </div>
                  </div>
                ) : (
                  /* For PDF files, we can show an embedded viewer */
                  <div className="space-y-4">
                    <div className="text-center py-4">
                      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Play className="h-8 w-8 text-red-600" />
                      </div>
                      <h4 className="text-lg font-medium mb-2">PDF Presentation</h4>
                      <p className="text-gray-600 mb-4">
                        This is a PDF presentation with {selectedPresentation.slides} slides.
                      </p>
                    </div>
                    
                    {/* Embedded PDF Viewer */}
                    <div className="border rounded-lg overflow-hidden">
                      <iframe
                        src={`http://localhost:3001/api/presentations/${selectedPresentation.id}/download`}
                        width="100%"
                        height="600"
                        className="w-full"
                        title={`${selectedPresentation.title} - PDF Viewer`}
                      />
                    </div>
                    
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={() => handleDownload(selectedPresentation)}
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90"
                      >
                        <Download className="h-4 w-4" />
                        Download PDF
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setIsViewModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDownload(selectedPresentation)}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90"
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
