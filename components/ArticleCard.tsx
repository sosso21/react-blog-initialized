"use client";

import Link from "next/link";
import { Article } from "@/constants/database";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const t = useTranslations("articles");

  return (
    <Card className="flex flex-col hover:shadow-lg overflow-hidden transition-all">
      <div className="relative bg-muted aspect-video overflow-hidden">
        <div className="absolute inset-0 flex justify-center items-center bg-linear-to-br from-primary/20 to-secondary/20">
          <div className="text-center">
            <div className="font-bold text-primary/40 text-4xl">IT</div>
            <div className="text-muted-foreground text-sm">
              {article.category}
            </div>
          </div>
        </div>
      </div>

      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{article.category}</Badge>
          <span className="flex items-center gap-1 text-muted-foreground text-xs">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>
        <h2 className="font-bold text-2xl leading-tight">{article.title}</h2>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-muted-foreground line-clamp-3">{article.content}</p>
      </CardContent>

      <CardFooter className="flex flex-col gap-4">
        <div className="flex items-center gap-4 w-full text-muted-foreground text-sm">
          <span className="flex items-center gap-1">
            <User className="w-4 h-4" aria-hidden="true" />
            {article.author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" aria-hidden="true" />
            {new Intl.DateTimeFormat("en-GB", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            }).format(new Date(article.publishedAt))}
          </span>
        </div>

        <Button asChild className="group w-full">
          <Link href={`/articles/${article.id}`}>
            {t("readMore")}
            <ArrowRight
              className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
