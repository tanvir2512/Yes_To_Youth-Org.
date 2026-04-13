// app/layout.tsx
import { Tiro_Bangla } from 'next/font/google'; // Import the font
import './globals.css';

// Configure the font
const tiroBangla = Tiro_Bangla({
  weight: '400',
  subsets: ['bengali'],
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html lang="bn"> {/* Change lang to bn for Bengali */}
      <body className={tiroBangla.className}> 
        {children}
      </body>
    </html>
  );
}