import { Metadata } from 'next';
import { SITE_CONFIG } from '@/constants';

export const metadata: Metadata = {
  title: `All Articles - ${SITE_CONFIG.name}`,
  description:
    'Browse our comprehensive collection of technology articles covering programming, web development, and IT best practices.',
  openGraph: {
    title: `All Articles - ${SITE_CONFIG.name}`,
    description:
      'Browse our comprehensive collection of technology articles covering programming, web development, and IT best practices.',
    url: `${SITE_CONFIG.url}/articles`,
    type: 'website',
  },
};

export default function ArticlesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
