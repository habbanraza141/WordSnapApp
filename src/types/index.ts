export interface Word {
  id: number;
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
}

export interface User {
  name: string;
  email: string;
  password: string;
}
