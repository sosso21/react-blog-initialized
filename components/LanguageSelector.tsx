"use client";

import { useRouter, usePathname } from "next/navigation";
import { SUPPORTED_LANGUAGES } from "@/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Languages } from "lucide-react";
import { useLocale } from "next-intl";

export function LanguageSelector() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const changeLanguage = (newLocale: string) => {
    if (!newLocale || !SUPPORTED_LANGUAGES[newLocale]) {
      throw new Error("ERROR_INVALID_LOCALE");
    }

    if (!pathname) {
      throw new Error("ERROR_INVALID_PATHNAME");
    }

    const segments = pathname.split("/").filter(Boolean);

    if (segments.length === 0) {
      router.replace(`/${newLocale}`);
      return;
    }

    segments[0] = newLocale;

    const newPath = `/${segments.join("/")}`;

    router.replace(newPath);
  };

  return (
    <Select value={locale} onValueChange={changeLanguage}>
      <SelectTrigger className="w-[140px]" aria-label="Select language">
        <Languages className="mr-2 w-4 h-4" />
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        {Object.entries(SUPPORTED_LANGUAGES).map(([code, { name }]) => {
          const segments = pathname.split("/").filter(Boolean);
          if (segments.length > 0) segments[0] = code;
          const previewPath = `/${segments.join("/")}`;

          return (
            <SelectItem key={code} value={code}>
              {name} - {previewPath}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
