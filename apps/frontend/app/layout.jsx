import "../public/assets/scss/main.scss";
import "@/styles/global.scss";
import Script from "next/script";
import PortfolioModal from "@/components/modals/PortfolioModal";
import BlogModal from "@/components/modals/BlogModal";
import ScrollTop from "@/components/common/ScrollTop";
import Chat from "@/components/common/Chat";
import Sidebar from "@/components/common/Sidebar";
import GlobalEffectsProvider from "@/components/common/GlobalEffectsProvider";
import ThemeScript from "@/components/common/ThemeScript";
import AppProviders from "@/components/providers/AppProviders";
import { ToastContainer } from "react-toastify";

export const metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <Script src="/assets/js/smooth.js" strategy="beforeInteractive" />
        <AppProviders>
          {children}

          <div className="modals-wrapper">
            <PortfolioModal />
            <BlogModal />
            <Sidebar />
            <Chat />
          </div>
          <ScrollTop />
          <ToastContainer
            position="bottom-right"
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
          <GlobalEffectsProvider />
        </AppProviders>
      </body>
    </html>
  );
}
