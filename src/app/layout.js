import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: {
    default: "Krishna Dental | Premium Dental Clinic & Implant Centre in Patna",
    template: "%s | Krishna Dental Patna",
  },
  description: "Experience painless dentistry with Dr. Rahul Kumar at Krishna Dental Patna Kumhrar. Specializing in single-sitting Root Canal (RCT), Dental Implants, Clear Aligners, and Cosmetic Smile Makeovers.",
  keywords: ["Krishna Dental Patna", "Dr. Rahul Kumar dentist", "Dental Implant Patna", "Root Canal treatment Kankarbagh", "Clear Aligners Patna", "Best dentist Kumhrar"],
  robots: "index, follow",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}

