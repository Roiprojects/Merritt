import './globals.css';
import ScrollRevealObserver from './components/ScrollRevealObserver';
import ViewportScaler from './components/ViewportScaler';

export const metadata = {
  title: 'Merritt Innovative Engineering × Concur Engineering',
  description:
    "We don't just provide engineering services. We partner with Trailblazers to turn ambitious ideas into exceptional engineering outcomes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400&family=Montserrat:ital,wght@0,400..700;1,400..700&family=Outfit:wght@500..800&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:ital,wght@0,400..700;1,400..700&family=Poppins:wght@600;700;800&family=Space+Grotesk:wght@500..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ViewportScaler />
        <ScrollRevealObserver />
        {children}
      </body>
    </html>
  );
}
