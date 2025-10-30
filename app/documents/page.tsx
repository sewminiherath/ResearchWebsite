'use client';

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Download, FileText, Calendar, HardDrive } from "lucide-react"
import { staticDocuments, type StaticDocument } from "@/data/static-data";

export default function DocumentsPage() {
  const documents = staticDocuments;

  const handleDownload = (doc: StaticDocument) => {
    // For static files, we'll use direct links
    const link = document.createElement('a');
    link.href = doc.file_path;
    link.download = doc.original_filename;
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
            <h1 className="text-5xl font-bold mb-4">Documents</h1>
            <p className="text-xl opacity-90">Access all project documentation and reports</p>
          </div>
        </section>

        {/* Documents Grid */}
        <section className="py-20 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {documents.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Documents Found</h3>
                <p className="text-muted-foreground">No documents have been uploaded yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {documents.map((doc) => (
                  <Card key={doc.id} className="p-6 hover:shadow-lg transition-shadow flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="text-primary" size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground">{doc.type}</p>
                        <p className="text-xs text-muted-foreground">{doc.size}</p>
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2 flex-1">{doc.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {new Date(doc.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                    <button 
                      onClick={() => handleDownload(doc)}
                      className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-2 rounded-lg hover:shadow-md transition-shadow font-medium"
                    >
                      <Download size={18} />
                      Download
                    </button>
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