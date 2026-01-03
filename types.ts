
import React from 'react';

export interface QuickFact {
  label: string;
  value: string | React.ReactNode;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  date: string;
  type: string;
  features: string[];
  implementation: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  description: string[];
}

export interface Reference {
  id: number;
  text: string;
  url?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  published: string;
  readingTime: string;
  category: string;
  intro: string;
  sections: { title: string; content?: string }[];
}
