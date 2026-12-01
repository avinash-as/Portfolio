"use client";

import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { usePathname } from "@/i18n/navigation";

function LanguageSwitcher() {
  const locale = useLocale();

  const targetUrl = "/en";

  return (
    <Button variant="outline" asChild>
      <a href={targetUrl} className="font-extrabold text-main">
        EN
      </a>
    </Button>
  );
}

export default LanguageSwitcher;
