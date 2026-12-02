import type { Metadata } from "next";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALCOR | Road Freight, Distribution & Fleet Services",
  description: "Africapaciti Logistics Corporation provides road freight, scheduled distribution and dedicated fleet services.",
  icons: { icon: "/alcor-mark.webp" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body id="top">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
