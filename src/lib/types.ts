import type { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  name: string;
  avatar: string;
  role: "patient" | "nutritionist" | "psychologist";
};

export type Message = {
  id: string;
  sender: User;
  recipient: User;
  text: string;
  timestamp: string;
};

export type Chat = {
  contact: User;
  messages: Message[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  content: string;
  imageId: string;
  author: string;
  date: string;
  tags: string[];
};

export type NavItem = {
  href: string;
  title: string;
  icon: LucideIcon;
};

export type Meal = "Breakfast" | "Lunch" | "Dinner" | "Snacks";

export type FoodLogItem = {
  id: number;
  name: string;
  calories: number;
  meal: Meal;
};

export type MoodLogItem = {
  date: string;
  mood: "Happy" | "Calm" | "Okay" | "Anxious" | "Sad";
  rating: number;
};

export type JournalEntry = {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: "Happy" | "Calm" | "Okay" | "Anxious" | "Sad";
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  achieved: boolean;
  dateAchieved?: string;
};
