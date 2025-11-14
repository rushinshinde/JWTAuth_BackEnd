export interface User {
    id?: number;
    username?: string;
    role?: 'Admin' | 'User' | string;
    token?: string;
  }
  