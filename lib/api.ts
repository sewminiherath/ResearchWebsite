// API client for backend integration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    // Get token from localStorage on client side
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token');
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  // Authentication
  async login(username: string, password: string) {
    const response = await this.request<{
      token: string;
      user: { id: number; username: string; email: string; role: string };
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });

    this.token = response.token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', response.token);
    }
    return response;
  }

  logout() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  // Domain sections
  async getDomainSections() {
    return this.request<Array<{
      id: number;
      title: string;
      content: string;
      order_index: number;
      created_at: string;
      updated_at: string;
    }>>('/domain');
  }

  // Milestones
  async getMilestones() {
    return this.request<Array<{
      id: number;
      title: string;
      date: string;
      marks: string;
      status: 'completed' | 'upcoming' | 'in_progress';
      description: string;
      order_index: number;
      created_at: string;
      updated_at: string;
    }>>('/milestones');
  }

  // Documents
  async getDocuments() {
    return this.request<Array<{
      id: number;
      title: string;
      date: string;
      size: string;
      type: string;
      file_path: string;
      original_filename: string;
      created_at: string;
      updated_at: string;
    }>>('/documents');
  }

  async downloadDocument(id: number) {
    const response = await fetch(`${this.baseURL}/documents/${id}/download`, {
      headers: this.token ? { Authorization: `Bearer ${this.token}` } : {},
    });

    if (!response.ok) {
      throw new Error('Download failed');
    }

    return response.blob();
  }

  // Presentations
  async getPresentations() {
    return this.request<Array<{
      id: number;
      title: string;
      date: string;
      slides: number;
      thumbnail_path?: string;
      file_path?: string;
      original_filename?: string;
      created_at: string;
      updated_at: string;
    }>>('/presentations');
  }

  async downloadPresentation(id: number) {
    const response = await fetch(`${this.baseURL}/presentations/${id}/download`, {
      headers: this.token ? { Authorization: `Bearer ${this.token}` } : {},
    });

    if (!response.ok) {
      throw new Error('Download failed');
    }

    return response.blob();
  }

  // Contact
  async submitContactMessage(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) {
    return this.request<{ message: string; id: number }>('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Health check
  async healthCheck() {
    return this.request<{ status: string; timestamp: string }>('/health');
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
export default apiClient;
