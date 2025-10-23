import { BlogPost } from '@/types';

let posts: BlogPost[] = [];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function addPost(post: BlogPost): void {
  posts.push(post);
}

export function deletePost(id: string): boolean {
  const initialLength = posts.length;
  posts = posts.filter(post => post.id !== id);
  return posts.length < initialLength;
}

export function getStats() {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  const todayPosts = posts.filter(post => 
    new Date(post.createdAt) >= todayStart
  );
  
  return {
    total: posts.length,
    today: todayPosts.length
  };
}
