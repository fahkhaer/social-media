import localFont from 'next/font/local';
import './globals.css';
import Navbar from '../components/layouts/navbar';

const sfProDisplay = localFont({
  src: [
    {
      path: '../../public/fonts/SFPRODISPLAYREGULAR.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SFPRODISPLAYMEDIUM.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SF-Pro-Display-Semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SFPRODISPLAYBOLD.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SF-Pro-Display-Heavy.woff2',
      weight: '800',
      style: 'normal',
    },
  ],
  variable: '--font-sfpro',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={sfProDisplay.variable}>
      <Navbar/>
      <body className='antialiased'>{children}</body>
    </html>
  );
}
