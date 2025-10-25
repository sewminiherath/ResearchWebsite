'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, FileText, Presentation, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [slides, setSlides] = useState('');
  const [type, setType] = useState<'document' | 'presentation'>('document');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title || !date) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', title);
      formData.append('date', date);
      
      if (type === 'presentation' && slides) {
        formData.append('slides', slides);
      }

      const endpoint = type === 'document' ? '/documents/upload' : '/presentations/upload';
      
      const response = await fetch(`http://localhost:3001/api${endpoint}`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      setSuccess(true);
      setFile(null);
      setTitle('');
      setDate('');
      setSlides('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Admin
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-8">Upload Files</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Document Upload */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Upload Document</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" value="document" onChange={() => setType('document')} />
              
              <div>
                <Label htmlFor="doc-file">File *</Label>
                <Input
                  id="doc-file"
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.txt"
                  required
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Supported formats: PDF, DOC, DOCX, TXT
                </p>
              </div>

              <div>
                <Label htmlFor="doc-title">Title *</Label>
                <Input
                  id="doc-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter document title"
                  required
                />
              </div>

              <div>
                <Label htmlFor="doc-date">Date *</Label>
                <Input
                  id="doc-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert>
                  <AlertDescription>
                    Document uploaded successfully!
                  </AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Document
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Presentation Upload */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Presentation className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Upload Presentation</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" value="presentation" onChange={() => setType('presentation')} />
              
              <div>
                <Label htmlFor="pres-file">File *</Label>
                <Input
                  id="pres-file"
                  type="file"
                  onChange={handleFileChange}
                  accept=".pptx,.ppt,.pdf"
                  required
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Supported formats: PPTX, PPT, PDF
                </p>
              </div>

              <div>
                <Label htmlFor="pres-title">Title *</Label>
                <Input
                  id="pres-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter presentation title"
                  required
                />
              </div>

              <div>
                <Label htmlFor="pres-date">Date *</Label>
                <Input
                  id="pres-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div>
                <Label htmlFor="pres-slides">Number of Slides</Label>
                <Input
                  id="pres-slides"
                  type="number"
                  value={slides}
                  onChange={(e) => setSlides(e.target.value)}
                  placeholder="Enter number of slides"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Presentation
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
