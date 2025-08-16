export interface Content {
  id: number;
  title: string;
  body: string;
  createdBy: string;
  createdAt: Date;
  updatedBy?: string;
  updatedAt?: Date;
  isPublished: boolean;
}