import "./globals.css";
import GlobalBackground from "@/components/globalbackground";


export const metadata = {
  title: "Rajjak Ahmed | Full Stack Developer",
  description:
    "Rajjak Ahmed — Aspiring Full Stack Developer building secure backend systems, cinematic UI experiences, and scalable products.",

  icons: {
    /* Standard Favicons */
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64x64.png", sizes: "64x64", type: "image/png" },
    ],

    /* Apple Touch Icon */
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],

    /* Android Chrome Icons */
    other: [
      {
        rel: "android-chrome",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "android-chrome",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Full Website Background */}
        <GlobalBackground />
      

        {/* Website Content */}
        {children}
      </body>
    </html>
  );
}
