import type { Metadata } from "next";
import "./globals.css";
import { Inter, Poppins } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["300","400","500","600","700"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["400","500","600","700"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" >
      <body className={`${inter.className} font-sans`} >
        {children}
      </body>
    </html>
  );
}
