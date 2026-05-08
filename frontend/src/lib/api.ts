export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Request failed: ${res.status} ${res.statusText} ${text}`);
  }

  return (await res.json()) as T;
}

export type IdeaRequest = {
  trend_seed?: string | null;
  user_style?: string | null;
};

export async function generateIdea(payload: IdeaRequest) {
  return postJson('/idea/generate', payload);
}

export async function analyzeUploadedAudio(file: File) {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${API_BASE_URL}/workspace/upload/analyze`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Upload failed: ${res.status} ${res.statusText} ${text}`);
  }

  return (await res.json()) as Promise<any>;
}

export type SEORequest = {
  theme: string;
  mood?: string | null;
  keywords?: string[];
  purpose?: string;
};

export async function generateSeo(payload: SEORequest) {
  return postJson('/seo/generate', payload);
}

export type SEOIntelligence = {
  ctr_score: number;
  viral_score: number;
  overall_score: number;
  trend_gaps: string[];
  verdict: string;
};

export type SEOResponse = {
  title: string;
  description: string;
  tags: string[];
  hashtags: string[];
  intelligence?: SEOIntelligence;
};

