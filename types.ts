
export enum NavTab {
  DASHBOARD = 'dashboard',
  WORKOUT = 'workout',
  DIET = 'diet',
  MEDITATION = 'meditation',
  BMI = 'bmi',
  CHAT = 'chat',
  PROFILE = 'profile'
}

export interface WorkoutExercise {
  name: string;
  sets: number;
  reps: string;
  instructions: string;
  imageUrl?: string; // AI generated action model
}

export interface WorkoutPlan {
  title: string;
  duration: string;
  exercises: WorkoutExercise[];
  recoveryTips: string;
}

export interface FoodItem {
  name: string;
  calories: number;
}

export interface Meal {
  name: string;
  description: string;
  calories: number;
  protein: string;
  items: FoodItem[];
}

export interface DietPlan {
  dailyCalories: number;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal[];
}

export interface UserProfile {
  name: string;
  email: string;
  weight: number;
  height: number;
  age: number;
  gender: string;
  activityLevel: string;
  goal: string;
  subscription: 'Free' | 'Premium';
}

export interface YogaAsana {
  name: string;
  sanskritName: string;
  benefits: string;
  steps: string[];
  duration: string;
  imageUrl?: string;
}

export interface YogaSequence {
  title: string;
  description: string;
  asanas: YogaAsana[];
}
