export enum MenuCategory {
  SOUP = 'Soup',
  NOODLES = 'Noodles',
  MOMOS = 'Momos',
  CHINESE = 'Chinese',
  ROLLS = 'Rolls',
  INDIAN_VEG = 'Indian Veg',
  INDIAN_NON_VEG = 'Indian Non-Veg',
  RICE = 'Rice & Breads',
  SNACKS = 'Snacks'
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  description?: string;
  isVeg: boolean;
  imagePrompt: string; // Specific prompt for AI image generation to ensure relevance
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface BookingState {
  isOpen: boolean;
}