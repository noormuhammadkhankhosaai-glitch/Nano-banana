
export interface UploadedImageData {
  url: string;
  base64: string;
  mimeType: string;
  width?: number;
  height?: number;
}

export interface GeneratedImageRecord {
  id: string; // Unique ID for each generated image
  url: string;
  prompt: string;
  timestamp: string; // ISO string
}