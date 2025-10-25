'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, FileText, Presentation } from 'lucide-react';
import { apiClient } from '@/lib/api';

interface FileUploadProps {
  type: 'document' | 'presentation';
}

export function FileUpload({ type }: FileUploadProps) {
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
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', title.trim());
      formData.append('date', date);
      // Determine file type from the actual file
      const fileExtension = file.name.split('.').pop()?.toUpperCase() || 'PDF';
      formData.append('type', fileExtension);
      
      if (type === 'presentation' && slides) {
        formData.append('slides', slides);
      }

      const endpoint = type === 'document' ? '/documents/upload' : '/presentations/upload';
      
      // Get fresh token
      const token = localStorage.getItem('auth_token');
      if (!token) {
        throw new Error('No authentication token found. Please login again.');
      }
      
      console.log('Uploading to:', `http://localhost:3001/api${endpoint}`);
      console.log('Form data contents:');
      for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      const response = await fetch(`http://localhost:3001/api${endpoint}`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        let errorMessage = `Upload failed with status ${response.status}`;
        try {
          const errorData = await response.json();
          console.error('Server error response:', errorData);
          errorMessage = errorData.error || errorData.message || errorMessage;
        } catch (parseError) {
          console.error('Could not parse error response:', parseError);
          const responseText = await response.text();
          console.error('Raw response:', responseText);
          errorMessage = `Server error: ${responseText}`;
        }
        throw new Error(errorMessage);
      }

      let result;
      try {
        result = await response.json();
        console.log('Upload successful:', result);
      } catch (parseError) {
        console.error('Could not parse success response:', parseError);
        result = { success: true };
      }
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
        {type === 'document' ? (
          <FileText className="h-5 w-5 text-primary" />
        ) : (
          <Presentation className="h-5 w-5 text-primary" />
        )}
        <h3 className="text-lg font-semibold">
          Upload {type === 'document' ? 'Document' : 'Presentation'}
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="file">File *</Label>
          <Input
            id="file"
            type="file"
            onChange={handleFileChange}
            accept={type === 'document' ? '.pdf,.doc,.docx,.txt' : '.pptx,.ppt,.pdf'}
            required
          />
          <p className="text-sm text-muted-foreground mt-1">
            {type === 'document' 
              ? 'Supported formats: PDF, DOC, DOCX, TXT' 
              : 'Supported formats: PPTX, PPT, PDF'
            }
          </p>
        </div>

        <div>
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={`Enter ${type} title`}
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
        </div>

        {type === 'presentation' && (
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
        )}

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert>
            <AlertDescription>
              {type === 'document' ? 'Document' : 'Presentation'} uploaded successfully!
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
              Upload {type === 'document' ? 'Document' : 'Presentation'}
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
