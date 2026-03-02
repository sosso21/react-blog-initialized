"use client";

import Link from "next/link";

import { Article } from "@/constants/database";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, User, ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";

interface ArticleDetailProps {
  article: Article | null;
}

export function ArticleDetail({ article }: ArticleDetailProps) {
  const t = useTranslations("articles");

  if (!article) {
    return (
      <main className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <h1 className="mb-4 font-bold text-4xl">Article Not Found</h1>
          <p className="mb-8 text-muted-foreground">{t("article-not-found")}</p>
          <Button asChild>
            <Link href="/articles">
              <ArrowLeft className="mr-2 w-4 h-4" aria-hidden="true" />
              {t("backToArticles")}
            </Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <article className="mx-auto px-4 py-12 max-w-4xl container">
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/articles">
            <ArrowLeft className="mr-2 w-4 h-4" aria-hidden="true" />
            {t("backToArticles")}
          </Link>
        </Button>

        <header className="mb-8">
          <Badge variant="secondary" className="mb-4">
            {article.category}
          </Badge>

          <h1 className="mb-6 font-bold text-4xl sm:text-5xl tracking-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4" aria-hidden="true" />
              {t("by")} {article.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              {t("publishedOn")}{" "}
              {new Intl.DateTimeFormat("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              }).format(new Date(article.publishedAt))}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
        </header>

        <Separator className="my-8" />

        <div className="relative bg-muted mb-8 rounded-lg aspect-video overflow-hidden">
          <div className="absolute inset-0 flex justify-center items-center bg-linear-to-br from-primary/30 to-secondary/30">
            <div className="text-center">
              <div className="font-bold text-primary/40 text-6xl">IT</div>
              <div className="text-muted-foreground text-lg">
                {article.category}
              </div>
            </div>
          </div>
        </div>

        <div className="dark:prose-invert max-w-none prose prose-neutral">
          <p className="text-lg leading-relaxed">{article.content}</p>
        </div>

        <Separator className="my-12" />

        <div className="flex justify-center">
          <Button asChild size="lg">
            <Link href="/articles">
              <ArrowLeft className="mr-2 w-4 h-4" aria-hidden="true" />
              {t("backToArticles")}
            </Link>
          </Button>
        </div>
      </article>
    </main>
  );
}
