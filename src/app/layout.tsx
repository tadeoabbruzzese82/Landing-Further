// app/layout.tsx
import './globals.css'; 
import { ReactNode } from "react";
import Navbar from './components/Navbar';
import Footer from "./components/Footer";

export const metadata = {
  title: "Further Academy",
  description: "Formación moderna en tecnología con Further Academy",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="container mx-auto px-4 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
