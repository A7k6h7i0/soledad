export type Category =
  | "Fashion"
  | "Food"
  | "Technology"
  | "Style"
  | "Living"
  | "Culture"
  | "Travel"
  | "Health"
  | "Video";

export interface Post {
  id: string;
  title: string;
  excerpt?: string;
  category: Category;
  date: string;
  image: string;
  author?: string;
  featured?: boolean;
}
