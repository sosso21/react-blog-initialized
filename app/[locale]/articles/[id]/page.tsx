import { ARTICLES } from '@/constants/database';
import { ArticleDetail } from '@/components/ArticleDetail';
import { Metadata } from 'next';
import { SITE_CONFIG } from '@/constants';

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    id: article.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = ARTICLES.find((a) => a.id === id);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: `${article.title} - ${SITE_CONFIG.name}`,
    description: article.content.slice(0, 160),
    authors: [{ name: article.author }],
    openGraph: {
      title: article.title,
      description: article.content.slice(0, 160),
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author],
      url: `${SITE_CONFIG.url}/articles/${article.id}`,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = ARTICLES.find((a) => a.id === id) || null;

  return <ArticleDetail article={article} />;
}
