export interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  publishedAt: string;
  imageUrl: string;
  category: string;
  readTime: string;
}

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Getting Started with Next.js 14',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    author: 'John Developer',
    publishedAt: '2024-01-15',
    imageUrl: '/images/nextjs-article.jpg',
    category: 'Web Development',
    readTime: '5 min read',
  },
  {
    id: '2',
    title: 'Modern JavaScript Best Practices',
    content:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    author: 'Sarah Tech',
    publishedAt: '2024-01-20',
    imageUrl: '/images/javascript-article.jpg',
    category: 'Programming',
    readTime: '7 min read',
  },
];
