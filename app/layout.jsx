import localFont from "next/font/local";
import "./globals.css";
import "easymde/dist/easymde.min.css";
import Providers from "@/components/Providers";
import { Toaster } from "@/components/ui/toaster";

const workSans = localFont({
  src: [
    {
      path: "./fonts/WorkSans-Black.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/WorkSans-Thin.ttf",
      weight: "100",
      style: "normal",
    },
  ],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata = {
  title: {
    default: "LifePost — Post, Vote and Grow",
    template: "%s | LifePost",
  },
  description:
    "Submit your startup, vote on ideas, and get noticed by a community of builders.",
  openGraph: {
    title: "LifePost — Post, Vote and Grow",
    description:
      "Submit your startup, vote on ideas, and get noticed by a community of builders.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#006848",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={workSans.variable}>
      <body>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
