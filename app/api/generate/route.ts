import { NextRequest, NextResponse } from 'next/server';
import { generateBlogPost } from '@/lib/blogGenerator';
import { addPost } from '@/lib/storage';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic } = body;
    
    const post = generateBlogPost(topic);
    addPost(post);
    
    return NextResponse.json({ 
      success: true, 
      post 
    });
  } catch (error) {
    console.error('Error generating blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate blog post' },
      { status: 500 }
    );
  }
}
