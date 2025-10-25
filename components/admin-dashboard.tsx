'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { apiClient } from '@/lib/api';
import { Download, Upload, Trash2, Edit, Save, X } from 'lucide-react';
import { FileUpload } from './file-upload';
import { DebugUpload } from './debug-upload';
import { SimpleUpload } from './simple-upload';
import { SimplePresentationUpload } from './simple-presentation-upload';
import { TeamMemberManager } from './team-member-manager';

interface AdminDashboardProps {
  isAuthenticated: boolean;
  onLogin: (username: string, password: string) => Promise<void>;
  onLogout: () => void;
}

export function AdminDashboard({ isAuthenticated, onLogin, onLogout }: AdminDashboardProps) {
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await onLogin(loginData.username, loginData.password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={loginData.username}
                onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
              />
            </div>
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Button onClick={onLogout} variant="outline">
            Logout
          </Button>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="domain">Domain</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="presentations">Presentations</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-2">Domain Sections</h3>
                <p className="text-3xl font-bold text-primary">6</p>
                <p className="text-sm text-muted-foreground">Active sections</p>
              </Card>
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-2">Milestones</h3>
                <p className="text-3xl font-bold text-primary">5</p>
                <p className="text-sm text-muted-foreground">Project milestones</p>
              </Card>
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-2">Documents</h3>
                <p className="text-3xl font-bold text-primary">6</p>
                <p className="text-sm text-muted-foreground">Uploaded files</p>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="domain">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Domain Sections Management</h3>
              <p className="text-muted-foreground">Domain sections are managed through the API. Use the backend admin interface or API endpoints to modify content.</p>
            </Card>
          </TabsContent>

          <TabsContent value="milestones">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Milestones Management</h3>
              <p className="text-muted-foreground">Milestones are managed through the API. Use the backend admin interface or API endpoints to modify content.</p>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <SimpleUpload />
            <DocumentManager />
          </TabsContent>

          <TabsContent value="presentations" className="space-y-6">
            <SimplePresentationUpload />
            <PresentationManager />
          </TabsContent>

          <TabsContent value="contact">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Contact Messages</h3>
              <p className="text-muted-foreground">Contact messages are managed through the API. Use the backend admin interface or API endpoints to view and manage messages.</p>
            </Card>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <TeamMemberManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Document Manager Component
function DocumentManager() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingDocument, setEditingDocument] = useState<any>(null);
  const [editForm, setEditForm] = useState({ title: '', date: '', type: '' });

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/documents');
      if (!response.ok) {
        throw new Error('Failed to fetch documents');
      }
      const data = await response.json();
      setDocuments(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (document: any) => {
    setEditingDocument(document);
    setEditForm({
      title: document.title || '',
      date: document.date || '',
      type: document.type || ''
    });
  };

  const handleSaveEdit = async () => {
    if (!editingDocument) return;

    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        throw new Error('No authentication token found. Please login again.');
      }

      const response = await fetch(`http://localhost:3001/api/documents/${editingDocument.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editForm)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Update failed');
      }

      const updatedDocument = await response.json();
      
      // Update local state
      setDocuments(documents.map(doc => 
        doc.id === editingDocument.id ? updatedDocument : doc
      ));
      
      setEditingDocument(null);
      alert('Document updated successfully!');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Update failed');
    }
  };

  const handleCancelEdit = () => {
    setEditingDocument(null);
    setEditForm({ title: '', date: '', type: '' });
  };

  const handleDelete = async (documentId: number, documentTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${documentTitle}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        throw new Error('No authentication token found. Please login again.');
      }

      const response = await fetch(`http://localhost:3001/api/documents/${documentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Delete failed');
      }

      // Remove from local state
      setDocuments(documents.filter(doc => doc.id !== documentId));
      alert('Document deleted successfully!');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const handleDownload = async (document: any) => {
    try {
      const response = await fetch(`http://localhost:3001/api/documents/${document.id}/download`);
      if (!response.ok) {
        throw new Error('Download failed');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = document.original_filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('Download error:', err);
      alert('Download failed. Please try again.');
    }
  };

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2">Loading documents...</span>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error: {error}</p>
          <Button onClick={fetchDocuments} variant="outline">
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Document Management</h3>
      {documents.length === 0 ? (
        <p className="text-muted-foreground">No documents found.</p>
      ) : (
        <div className="space-y-4">
          {documents.map((doc) => (
            <div key={doc.id} className="p-4 border rounded-lg">
              {editingDocument && editingDocument.id === doc.id ? (
                // Edit Mode
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="edit-title">Title</Label>
                      <Input
                        id="edit-title"
                        value={editForm.title || ''}
                        onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                        placeholder="Document title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="edit-date">Date</Label>
                      <Input
                        id="edit-date"
                        type="date"
                        value={editForm.date || ''}
                        onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Select the date when the document was created
                      </p>
                    </div>
                    <div>
                      <Label htmlFor="edit-type">Type</Label>
                      <Input
                        id="edit-type"
                        value={editForm.type || ''}
                        onChange={(e) => setEditForm({...editForm, type: e.target.value})}
                        placeholder="Document type"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveEdit}>
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                // View Mode
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium">{doc.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {new Date(doc.date).toLocaleDateString()} • {doc.size} • {doc.type}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(doc)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(doc)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(doc.id, doc.title)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

// Presentation Manager Component
function PresentationManager() {
  const [presentations, setPresentations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingPresentation, setEditingPresentation] = useState<any>(null);
  const [editForm, setEditForm] = useState({ title: '', date: '', type: '', slides: '' });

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

  const handleEdit = (presentation: any) => {
    setEditingPresentation(presentation);
    setEditForm({
      title: presentation.title || '',
      date: presentation.date || '',
      type: presentation.type || '',
      slides: presentation.slides ? presentation.slides.toString() : ''
    });
  };

  const handleSaveEdit = async () => {
    if (!editingPresentation) return;

    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        throw new Error('No authentication token found. Please login again.');
      }

      const response = await fetch(`http://localhost:3001/api/presentations/${editingPresentation.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...editForm,
          slides: parseInt(editForm.slides)
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Update failed');
      }

      const updatedPresentation = await response.json();
      
      // Update local state
      setPresentations(presentations.map(pres => 
        pres.id === editingPresentation.id ? updatedPresentation : pres
      ));
      
      setEditingPresentation(null);
      alert('Presentation updated successfully!');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Update failed');
    }
  };

  const handleCancelEdit = () => {
    setEditingPresentation(null);
    setEditForm({ title: '', date: '', type: '', slides: '' });
  };

  const handleDelete = async (presentationId: number, presentationTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${presentationTitle}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        throw new Error('No authentication token found. Please login again.');
      }

      const response = await fetch(`http://localhost:3001/api/presentations/${presentationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Delete failed');
      }

      // Remove from local state
      setPresentations(presentations.filter(pres => pres.id !== presentationId));
      alert('Presentation deleted successfully!');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const handleDownload = async (presentation: any) => {
    try {
      const response = await fetch(`http://localhost:3001/api/presentations/${presentation.id}/download`);
      if (!response.ok) {
        throw new Error('Download failed');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = presentation.original_filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('Download error:', err);
      alert('Download failed. Please try again.');
    }
  };

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2">Loading presentations...</span>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error: {error}</p>
          <Button onClick={fetchPresentations} variant="outline">
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Presentation Management</h3>
      {presentations.length === 0 ? (
        <p className="text-muted-foreground">No presentations found.</p>
      ) : (
        <div className="space-y-4">
          {presentations.map((pres) => (
            <div key={pres.id} className="p-4 border rounded-lg">
              {editingPresentation && editingPresentation.id === pres.id ? (
                // Edit Mode
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="edit-pres-title">Title</Label>
                      <Input
                        id="edit-pres-title"
                        value={editForm.title || ''}
                        onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                        placeholder="Presentation title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="edit-pres-date">Date</Label>
                      <Input
                        id="edit-pres-date"
                        type="date"
                        value={editForm.date || ''}
                        onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Select the date when the presentation was held
                      </p>
                    </div>
                    <div>
                      <Label htmlFor="edit-pres-type">Type</Label>
                      <Input
                        id="edit-pres-type"
                        value={editForm.type || ''}
                        onChange={(e) => setEditForm({...editForm, type: e.target.value})}
                        placeholder="Presentation type"
                      />
                    </div>
                    <div>
                      <Label htmlFor="edit-pres-slides">Slides</Label>
                      <Input
                        id="edit-pres-slides"
                        type="number"
                        value={editForm.slides || ''}
                        onChange={(e) => setEditForm({...editForm, slides: e.target.value})}
                        placeholder="Number of slides"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveEdit}>
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                      <X className="h-4 w-4 mr-1" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                // View Mode
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium">{pres.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {new Date(pres.date).toLocaleDateString()} • {pres.slides} slides • {pres.size} • {pres.type}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(pres)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(pres)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(pres.id, pres.title)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
