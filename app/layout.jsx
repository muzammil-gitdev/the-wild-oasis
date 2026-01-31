import Navigation from "@/app/_components/Navigation";
import "@/app/_styles/global.css";
import { Josefin_Sans } from "next/font/google";
import Logo from "./_components/Logo";
import Header from "./_components/Header";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  // title: "Create Next App",
  title: {
    template: "%s - The Wild Oasis",
    default: "Welcome The Wild Oasis",
    description:
      "Luxurious cabin hotel loacted in the heart of the Itaian Dolomites surrounded by beautiful mountains and dark forest",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin.className} min-h-screen bg-primary-950 text-primary-100 flex flex-col relative`}
      >
        <Header />
        <div className="flex-1 px-8 py-12 grid">
          <main className="max-w-7xl w-full mx-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
