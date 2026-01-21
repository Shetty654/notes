export type User = {
    username: string,
    email: string;
    role: string[];
  };
  
  export type AuthResponse = {
    jwt: string;
    user: User;
  };

  export type Tag = {
    id?: number;
    name: string;
  }

  export type Note = {
    id: number;
    title: string;
    content: string;
    isPinned: boolean;
    isArchived: boolean;
    lastAccessedAt: Date;
    createdAt: string;
    updatedAt: Date;
    tags: Tag[];
  }