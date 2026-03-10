import "./globals.css";
import { Inter } from "next/font/google";
import { Metadata } from "next"; 

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "VIvaDecor", 
  description: "Description of your interior design project",
  icons: {
    icon: "/favicon.ico", 
    
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}