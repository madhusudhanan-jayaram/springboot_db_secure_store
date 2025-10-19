export interface SensitiveData {
  id?: number;
  title: string;
  description: string;
  sensitiveInfo: string;
  additionalNotes?: string;
  category?: string;
  createdAt?: Date;
  updatedAt?: Date;
  createdBy?: string;
}

export interface SensitiveDataRequest {
  title: string;
  description: string;
  sensitiveInfo: string;
  additionalNotes?: string;
  category?: string;
  createdBy?: string;
}