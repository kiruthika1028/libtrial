import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'Library Management System',
  description: 'Full stack library management system',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}