import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import "../globals.css";

export const metadata: Metadata = {
  title: "SkinGuide",
  description: "Tu piel, tu guía",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
