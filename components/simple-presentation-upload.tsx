'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, Presentation } from 'lucide-react';

export function SimplePresentationUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [slides, setSlides] = useState('');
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
    
    // Clear previous messages
    setError('');
    setSuccess(false);
    
    // Basic validation
    if (!file) {
      setError('Please select a file');
      return;
    }
    
    if (!title.trim()) {
      setError('Please enter a title');
      return;
    }
    
    if (!date) {
      setError('Please select a date');
      return;
    }

    setLoading(true);

    try {
      // Get fresh token
      const token = localStorage.getItem('auth_token');
      if (!token) {
        throw new Error('No authentication token found. Please login again.');
      }

      // Create form data
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', title.trim());
      formData.append('date', date);
      formData.append('slides', slides || '0');
      
      // Get file extension for type
      const fileExtension = file.name.split('.').pop()?.toUpperCase() || 'PPTX';
      formData.append('type', fileExtension);

      console.log('Uploading presentation:', file.name);
      console.log('Title:', title);
      console.log('Date:', date);
      console.log('Slides:', slides);
      console.log('Type:', fileExtension);

      const response = await fetch('http://localhost:3001/api/presentations/upload', {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Upload failed:', errorText);
        throw new Error(`Upload failed: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log('Upload successful:', result);
      
      setSuccess(true);
      
      // Reset form
      setFile(null);
      setTitle('');
      setDate('');
      setSlides('');
      
      // Reset file input
      const fileInput = document.getElementById('file') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
    } catch (err) {
      console.error('Upload error:', err);
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Presentation className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Simple Presentation Upload</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="file">File *</Label>
          <Input
            id="file"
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
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter presentation title"
            required
          />
        </div>

        <div>
          <Label htmlFor="date">Date *</Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <p className="text-sm text-muted-foreground mt-1">
            Select the date when the presentation was held or created
          </p>
        </div>

        <div>
          <Label htmlFor="slides">Number of Slides</Label>
          <Input
            id="slides"
            type="number"
            value={slides}
            onChange={(e) => setSlides(e.target.value)}
            placeholder="Enter number of slides"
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
              Presentation uploaded successfully! Check the console for details.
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
              Upload Presentation
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
