import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { graphqlClient } from "@/src/lib/graphql-client";
import { GET_MENU } from "@/src/lib/queries/getMenu";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GraphQL Mock Demo",
  description: "GraphQL Mock Server Example",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await graphqlClient.request(GET_MENU);

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header
          style={{
            padding: "1rem",
            borderBottom: "1px solid #ddd",
          }}
        >
          <nav
            style={{
              display: "flex",
              gap: "20px",
            }}
          >
            {data.menu.map((item: any) => (
              <a
                key={item.id}
                href={item.url}
              >
                {item.text}
              </a>
            ))}
          </nav>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}