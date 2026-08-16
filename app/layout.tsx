import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Рыбалка на Кольском", template: "%s · Рыбалка на Кольском" },
  description: "Проверенные рыболовные маршруты Кольского полуострова: карты, GPX, координаты и личный опыт.",
};

export const viewport: Viewport = { themeColor: "#07131b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
