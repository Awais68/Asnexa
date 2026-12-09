// Shapes of the documents the admin pages read from the backend. Only the
// fields the UI touches are listed; the backend may send more.

export type AdminBlogPost = {
  _id: string;
  title: string;
  date?: string;
  categories?: string[];
  published?: boolean;
};

export type AdminProject = {
  _id: string;
  title: string;
  category?: string;
  tags?: string[];
  href?: string;
};

export type AdminExperience = {
  _id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  order?: number;
};

export type AdminService = {
  _id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
};

export type AdminSkill = {
  _id: string;
  name: string;
  description?: string;
  icon?: string;
  tint?: string;
  category?: string;
  order?: number;
};

export type AdminMessage = {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  read: boolean;
  createdAt: string;
};
