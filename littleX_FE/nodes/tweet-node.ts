export interface TweetNode {
  id: string; // Tweet ID
  username: string;
  content: string;
  embedding: number[];
  likes: string[]; // or array of user IDs
  comments: Comment[]; // or array of comment IDs
  created_at?: string;
  hashtags?: string[]; // AI-generated hashtags
  sentiment?: "positive" | "negative" | "neutral"; // AI sentiment
  sentiment_confidence?: number; // Enhanced: confidence score
  emotions?: string[]; // Enhanced: detected emotions
  view_count?: number;
  virality_score?: number; // Enhanced: engagement prediction
}
export interface Comment {
  id: string;
  username: string;
  content: string;
}
