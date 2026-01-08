import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Provider from "./Provider";
import Footer from "./cpmponents/Footer";
import Header from "./cpmponents/Header";
import LoginAndSignUp from "./cpmponents/LoginAndSignUp";
import AuthFrist from "./cpmponents/AuthFrist";
const OutfitSans = Outfit({
  variable: "--font-Outfit-sans",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "green cart",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${OutfitSans.variable} antialiased`}>
        <Provider>
          <AuthFrist/>
          <LoginAndSignUp/>
          <Header />
          {children}
          <Footer />
        </Provider>
      </body>
    </html>
  );
}
