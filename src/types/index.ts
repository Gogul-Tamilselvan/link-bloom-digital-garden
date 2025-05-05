
export interface Link {
  id: string;
  title: string;
  url: string;
  description?: string;
  clicks: number;
}

export interface Social {
  id: string;
  platform: 'instagram' | 'twitter' | 'facebook' | 'linkedin' | 'youtube' | 'github';
  url: string;
}

export interface Profile {
  name: string;
  bio: string;
  avatar: string;
}
