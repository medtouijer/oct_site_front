import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ApolloWrapper } from "@/components/ApolloWrapper";

export const metadata: Metadata = {
  title: {
    default: "Office du Commerce de la Tunisie | OCT",
    template: "%s | OCT",
  },
  description:
    "L'Office du Commerce de la Tunisie — acteur clé dans la promotion du commerce national et international depuis 1962.",
  keywords: ["OCT", "Office Commerce Tunisie", "importation", "sucre", "café", "riz", "thé"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col bg-white">
        <ApolloWrapper>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ApolloWrapper>
      </body>
    </html>
  );
}
