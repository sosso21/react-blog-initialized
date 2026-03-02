"use client";

import Link from "next/link";

import { SITE_CONFIG } from "@/constants";
import {
  Code2,
  Github,
  Linkedin,
  Mail,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t">
      <div className="mx-auto px-4 py-12 max-w-7xl container">
        <div className="gap-8 grid md:grid-cols-3">
          <div>
            <Link href="/articles" className="flex items-center space-x-2 mb-4">
              <Code2 className="w-6 h-6" aria-hidden="true" />
              <span className="font-bold text-xl">{SITE_CONFIG.name}</span>
            </Link>
            <p className="max-w-xs text-muted-foreground text-sm">
              {t("description")}
            </p>
            <div className="space-y-2 mt-4">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t("quickLinks")}</h3>
            <nav className="flex flex-col space-y-3">
              <Link
                href="/articles"
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                {t("articles")}
              </Link>
              <a
                href={SITE_CONFIG.contactFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                {t("contact")}
              </a>
            </nav>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t("followUs")}</h3>
            <div className="flex gap-4">
              <a
                href={SITE_CONFIG.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} {SITE_CONFIG.name}. {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
