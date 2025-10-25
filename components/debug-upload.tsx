'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, Bug } from 'lucide-react';

export function DebugUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('Test Document');
  const [date, setDate] = useState('2024-10-25');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const testUpload = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', title);
      formData.append('date', date);
      // Determine file type from the actual file
      const fileExtension = file.name.split('.').pop()?.toUpperCase() || 'PDF';
      formData.append('type', fileExtension);

      const token = localStorage.getItem('auth_token');
      console.log('Token:', token);

      const response = await fetch('http://localhost:3001/api/documents/upload', {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      const responseText = await response.text();
      console.log('Response body:', responseText);

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status} - ${responseText}`);
      }

      const data = JSON.parse(responseText);
      setResult(data);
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
        <Bug className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Debug Upload</h3>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="debug-file">File</Label>
          <Input
            id="debug-file"
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt"
          />
        </div>

        <div>
          <Label htmlFor="debug-title">Title</Label>
          <Input
            id="debug-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="debug-date">Date</Label>
          <Input
            id="debug-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <Alert>
            <AlertDescription>
              Upload successful! Check console for details.
            </AlertDescription>
          </Alert>
        )}

        <Button onClick={testUpload} disabled={loading} className="w-full">
          {loading ? 'Testing...' : 'Test Upload'}
        </Button>
      </div>
    </Card>
  );
}
