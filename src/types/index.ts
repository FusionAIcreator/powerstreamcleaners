export interface ProjectSubmission {
  id: string;
  customerInfo: {
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  projectDetails: {
    type: string;
    scope: string;
    timeline: string;
    requirements: string;
  };
  photos: File[];
  submittedAt: Date;
  status: 'pending' | 'reviewed' | 'quoted' | 'scheduled' | 'completed';
}

export interface CompletedJob {
  id: string;
  title: string;
  description: string;
  category: string;
  images: string[];
  completedDate: Date;
  location?: string;
}

export interface FormErrors {
  [key: string]: string;
}