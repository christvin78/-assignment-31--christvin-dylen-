"use client";
import { ConfigProvider } from "antd";
import "./globals.css";

export const metadata = {
  title: "Next.js SSG & SSR Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider>
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}
