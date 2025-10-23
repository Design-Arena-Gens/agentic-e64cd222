import { BlogPost } from '@/types';

const topics = [
  'Technology', 'Health & Wellness', 'Finance & Investment', 'Travel', 
  'Food & Cooking', 'Fitness', 'Personal Development', 'Business',
  'Digital Marketing', 'Cryptocurrency', 'Real Estate', 'Fashion',
  'Home Improvement', 'Parenting', 'Education', 'Entertainment'
];

const titleTemplates = [
  'The Ultimate Guide to {topic} in 2025',
  '10 Proven Ways to Master {topic}',
  'How to Get Started with {topic}: A Beginner\'s Guide',
  '{topic} Secrets That Experts Don\'t Want You to Know',
  'Transform Your Life with These {topic} Tips',
  'The Complete {topic} Strategy for Success',
  'Why {topic} is More Important Than Ever',
  '7 Common {topic} Mistakes and How to Avoid Them',
  'The Future of {topic}: What You Need to Know',
  'Unlock Your Potential: Advanced {topic} Techniques'
];

const contentTemplates = {
  intro: [
    'In today\'s fast-paced world, understanding {topic} has become more crucial than ever. Whether you\'re a beginner or looking to enhance your existing knowledge, this comprehensive guide will provide you with valuable insights and actionable strategies.',
    'Are you ready to take your {topic} journey to the next level? This article will explore everything you need to know about {topic}, from fundamental concepts to advanced techniques that can transform your approach.',
    'The landscape of {topic} is constantly evolving, and staying ahead of the curve is essential for success. In this detailed guide, we\'ll dive deep into the most effective strategies and best practices.',
  ],
  sections: [
    {
      title: 'Understanding the Basics',
      content: 'Before diving into advanced concepts, it\'s essential to build a solid foundation. {topic} encompasses various elements that work together to create a comprehensive system. By mastering these fundamentals, you\'ll be better equipped to tackle more complex challenges and opportunities that arise.'
    },
    {
      title: 'Key Strategies for Success',
      content: 'Success in {topic} requires a strategic approach. The most effective practitioners focus on consistency, continuous learning, and adapting to changing circumstances. By implementing proven methodologies and staying committed to your goals, you can achieve remarkable results.'
    },
    {
      title: 'Common Pitfalls to Avoid',
      content: 'Many people make critical mistakes when approaching {topic}. These errors can cost valuable time, resources, and opportunities. Understanding what not to do is just as important as knowing the right steps to take. Learn from others\' experiences and avoid these common traps.'
    },
    {
      title: 'Advanced Techniques',
      content: 'Once you\'ve mastered the basics, it\'s time to explore advanced techniques that can give you a competitive edge. These sophisticated approaches require dedication and practice, but the rewards are well worth the effort. Implement these strategies to accelerate your progress.'
    },
    {
      title: 'Tools and Resources',
      content: 'Having the right tools and resources at your disposal can make a significant difference in your {topic} journey. From software solutions to educational materials, investing in quality resources will pay dividends in the long run. Discover the essential tools that professionals rely on.'
    },
    {
      title: 'Real-World Applications',
      content: 'Theory is important, but practical application is where real learning happens. Explore real-world scenarios and case studies that demonstrate how {topic} principles work in action. These examples will help you understand how to apply concepts to your own situation.'
    },
    {
      title: 'Measuring Your Progress',
      content: 'Tracking your progress is crucial for continuous improvement. Establish clear metrics and benchmarks to evaluate your performance. Regular assessment allows you to identify areas for improvement and celebrate your achievements along the way.'
    },
    {
      title: 'Future Trends and Opportunities',
      content: 'The world of {topic} is constantly evolving, with new trends and opportunities emerging regularly. Staying informed about future developments will help you stay ahead of the competition and position yourself for long-term success. Embrace innovation and be ready to adapt.'
    }
  ],
  conclusion: [
    'Mastering {topic} is a journey that requires dedication, patience, and continuous learning. By implementing the strategies and techniques outlined in this guide, you\'ll be well on your way to achieving your goals. Remember that success doesn\'t happen overnight, but with consistent effort and the right approach, you can accomplish remarkable things.',
    'As we\'ve explored throughout this comprehensive guide, {topic} offers tremendous opportunities for those willing to invest the time and effort. Take action on what you\'ve learned today, and don\'t be afraid to experiment and find what works best for your unique situation. Your success story starts now.',
    'The insights and strategies shared in this article provide a solid foundation for your {topic} journey. Whether you\'re just starting out or looking to refine your existing approach, remember that continuous improvement is the key to long-term success. Stay curious, keep learning, and never stop growing.',
  ]
};

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateKeywords(topic: string): string[] {
  const baseKeywords = [
    `${topic} guide`,
    `${topic} tips`,
    `${topic} strategies`,
    `how to ${topic}`,
    `${topic} for beginners`,
    `best ${topic} practices`,
    `${topic} techniques`,
    `${topic} success`
  ];
  return baseKeywords.slice(0, 5 + Math.floor(Math.random() * 3));
}

export function generateBlogPost(customTopic?: string): BlogPost {
  const topic = customTopic || getRandomElement(topics);
  const titleTemplate = getRandomElement(titleTemplates);
  const title = titleTemplate.replace('{topic}', topic);
  
  const intro = getRandomElement(contentTemplates.intro).replace(/{topic}/g, topic);
  
  const selectedSections = contentTemplates.sections
    .sort(() => Math.random() - 0.5)
    .slice(0, 5 + Math.floor(Math.random() * 3));
  
  const sections = selectedSections.map(section => {
    return `\n\n## ${section.title}\n\n${section.content.replace(/{topic}/g, topic)}`;
  }).join('');
  
  const conclusion = getRandomElement(contentTemplates.conclusion).replace(/{topic}/g, topic);
  
  const content = `# ${title}\n\n${intro}${sections}\n\n## Conclusion\n\n${conclusion}\n\n---\n\n*This article was created to provide valuable information about ${topic}. For more insights and updates, stay tuned to our blog.*`;
  
  const wordCount = content.split(/\s+/).length;
  const keywords = generateKeywords(topic);
  const metaDescription = `Discover everything you need to know about ${topic}. This comprehensive guide covers essential strategies, tips, and techniques for success. Perfect for beginners and experts alike.`;
  
  return {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    title,
    content,
    category: topic,
    keywords,
    metaDescription,
    wordCount,
    createdAt: new Date().toISOString()
  };
}
