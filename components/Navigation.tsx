"use client";

import Link from "next/link";

import { useAuth } from "@/contexts/AuthContext";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";
import { SITE_CONFIG } from "@/constants";
import { Code2, ExternalLink, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslations } from "next-intl";

export function Navigation() {
  const t = useTranslations("nav");
  const { user, signOut, loading } = useAuth();

  return (
    <header className="top-0 z-50 sticky bg-background/95 supports-backdrop-filter:bg-background/60 backdrop-blur-sm border-b w-full">
      <nav className="flex justify-between items-center mx-auto px-4 max-w-7xl h-16 container">
        <Link
          href="/articles"
          className="flex items-center space-x-2 hover:text-primary transition-colors"
        >
          <Code2 className="w-6 h-6" aria-hidden="true" />
          <span className="font-bold text-xl">{SITE_CONFIG.name}</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/articles"
            className="font-medium hover:text-primary text-sm transition-colors"
          >
            {t("articles")}
          </Link>

          <Button variant="outline" size="sm" asChild>
            <a
              href={SITE_CONFIG.contactFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              {t("contact")}
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </Button>

          {!loading && (
            <>
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <div className="px-2 py-1.5 font-medium text-gray-700 dark:text-gray-300 text-sm">
                      {user.email}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={signOut}>
                      <LogOut className="mr-2 w-4 h-4" aria-hidden="true" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/auth/login">Sign In</Link>
                  </Button>
                  <Button size="sm" asChild>
                    <Link href="/auth/register">Sign Up</Link>
                  </Button>
                </div>
              )}
            </>
          )}

          <div className="flex items-center gap-2 pl-4 border-l">
            <ThemeToggle />
            <LanguageSelector />
          </div>
        </div>
      </nav>
    </header>
  );
}
