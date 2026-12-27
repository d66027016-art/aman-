import { Analytics } from '@vercel/analytics/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ContactPage } from './pages/ContactPage';

export interface AppProps {
  pathname: string;
}

export function normalizePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0];
  if (clean === '/contact' || clean === '/contact/') {
    return '/contact';
  }
  return '/';
}

export function App({ pathname }: AppProps) {
  const currentPath = normalizePath(pathname);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0D0F17]">
      <Header currentPath={currentPath} />
      <div className="flex-1">
        {currentPath === '/contact' ? <ContactPage /> : <HomePage />}
      </div>
      <Footer />
      <Analytics />
    </div>
  );
}
