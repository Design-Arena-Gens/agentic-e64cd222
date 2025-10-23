'use client';

import { useState, useEffect } from 'react';
import { BlogPost } from '@/types';

export default function Home() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [autoGenerate, setAutoGenerate] = useState(false);
  const [topic, setTopic] = useState('');
  const [stats, setStats] = useState({ total: 0, today: 0 });

  useEffect(() => {
    loadPosts();
    loadStats();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (autoGenerate) {
      interval = setInterval(() => {
        generateBlog();
      }, 60000);
    }
    return () => clearInterval(interval);
  }, [autoGenerate]);

  const loadPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error('Failed to load posts:', error);
    }
  };

  const loadStats = async () => {
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const generateBlog = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic || undefined }),
      });
      const data = await res.json();
      if (data.success) {
        await loadPosts();
        await loadStats();
        setTopic('');
      }
    } catch (error) {
      console.error('Failed to generate blog:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id: string) => {
    try {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      await loadPosts();
      await loadStats();
    } catch (error) {
      console.error('Failed to delete blog:', error);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-indigo-900 mb-4">
            💰 Money Making Blog Machine
          </h1>
          <p className="text-xl text-gray-700">
            Automated AI Blog Generator for Google Sites Monetization
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Posts</h3>
            <p className="text-4xl font-bold text-indigo-600">{stats.total}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Today</h3>
            <p className="text-4xl font-bold text-green-600">{stats.today}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Status</h3>
            <div className="flex items-center">
              <div className={`w-4 h-4 rounded-full mr-2 ${autoGenerate ? 'bg-green-500' : 'bg-gray-400'}`}></div>
              <p className="text-xl font-semibold">{autoGenerate ? 'Active' : 'Paused'}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Generate New Blog Post</h2>
          
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Topic (Optional - AI will choose if empty)
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Technology, Health, Finance, Travel..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-4 mb-6">
            <button
              onClick={generateBlog}
              disabled={loading}
              className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Generating...' : '✨ Generate Blog Post'}
            </button>
            
            <button
              onClick={() => setAutoGenerate(!autoGenerate)}
              className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-colors ${
                autoGenerate
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {autoGenerate ? '⏸ Stop Auto-Generate' : '▶ Start Auto-Generate (1/min)'}
            </button>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <h3 className="font-semibold text-blue-900 mb-2">📝 How to Post to Google Sites:</h3>
            <ol className="list-decimal list-inside text-sm text-blue-800 space-y-1">
              <li>Go to your Google Site editor</li>
              <li>Click "Insert" → "Text box"</li>
              <li>Copy the generated content below</li>
              <li>Paste into your Google Site</li>
              <li>Add AdSense ads between paragraphs</li>
              <li>Publish your site to start earning!</li>
            </ol>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Generated Blog Posts</h2>
          
          {posts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-xl">No posts generated yet.</p>
              <p className="mt-2">Click "Generate Blog Post" to create your first money-making content!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <div key={post.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h3>
                      <div className="flex gap-4 text-sm text-gray-500">
                        <span>📅 {new Date(post.createdAt).toLocaleString()}</span>
                        <span>🏷️ {post.category}</span>
                        <span>📊 {post.wordCount} words</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => copyToClipboard(post.content)}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 text-sm font-semibold"
                      >
                        📋 Copy
                      </button>
                      <button
                        onClick={() => deleteBlog(post.id)}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-sm font-semibold"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-700 mb-2">Meta Description:</h4>
                    <p className="text-sm text-gray-600 mb-4">{post.metaDescription}</p>
                    
                    <h4 className="font-semibold text-gray-700 mb-2">Keywords:</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.keywords.map((keyword, idx) => (
                        <span key={idx} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                          {keyword}
                        </span>
                      ))}
                    </div>
                    
                    <h4 className="font-semibold text-gray-700 mb-2">Content Preview:</h4>
                    <div className="text-sm text-gray-700 whitespace-pre-wrap max-h-48 overflow-y-auto">
                      {post.content.substring(0, 500)}...
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="mt-12 text-center text-gray-600">
          <p className="mb-2">💡 Pro Tips for Maximum Earnings:</p>
          <ul className="text-sm space-y-1">
            <li>• Post consistently (3-5 articles per day)</li>
            <li>• Use trending topics for better traffic</li>
            <li>• Add Google AdSense to your site</li>
            <li>• Share posts on social media</li>
            <li>• Optimize for SEO with provided keywords</li>
          </ul>
        </footer>
      </div>
    </div>
  );
}
