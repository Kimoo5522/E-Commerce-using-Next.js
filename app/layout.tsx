import "@/app/globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { WixClientContextProvider } from "./context/wixContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="">
        <WixClientContextProvider>
          <Navbar />
          {children}
          <Footer />
        </WixClientContextProvider>
      </body>
    </html>
  );
}
