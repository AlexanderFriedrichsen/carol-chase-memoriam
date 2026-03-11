export interface Memory {
  id: string;
  name: string;
  relationship: string;
  message: string;
  photo_urls: string[];
  created_at: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
