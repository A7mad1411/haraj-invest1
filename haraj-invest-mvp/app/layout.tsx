import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Haraj-invest | سوق الفرص والمشاريع", description: "منصة رقمية لعرض المشاريع والفرص التجارية." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="ar" dir="rtl"><body className="bg-slate-50 text-slate-950 antialiased">{children}</body></html>; }
