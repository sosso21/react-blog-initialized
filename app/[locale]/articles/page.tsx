"use client";

import { ARTICLES } from "@/constants/database";
import { ArticleCard } from "@/components/ArticleCard";
import { useTranslations } from "next-intl";

export default function ArticlesPage() {
  const t = useTranslations("articles");

  return (
    <main className="min-h-screen">
      <section className="bg-muted/50 border-b">
        <div className="mx-auto px-4 py-16 max-w-7xl container">
          <h1 className="mb-4 font-bold text-4xl sm:text-5xl tracking-tight">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-muted-foreground text-xl">
            {t("description")}
          </p>
        </div>
      </section>

      <section className="mx-auto px-4 py-12 max-w-7xl container">
        <div className="gap-8 grid sm:grid-cols-2 lg:grid-cols-2">
          {ARTICLES.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {ARTICLES.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground"> {t('no-article-available')} </p>
          </div>
        )}
      </section>
    </main>
  );
}
