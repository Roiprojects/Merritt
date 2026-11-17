import './globals.css';
import ScrollRevealObserver from './components/ScrollRevealObserver';

export const metadata = {
  title: 'Merritt Innovative Engineering × Concur Engineering',
  description:
    "We don't just provide engineering services. We partner with Trailblazers to turn ambitious ideas into exceptional engineering outcomes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ScrollRevealObserver />
        {children}
      </body>
    </html>
  );
}
