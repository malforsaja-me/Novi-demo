import { Playfair_Display, Syne } from "next/font/google";

export const playfairDisplay = Playfair_Display({
  weight: '400',
  style: 'italic',
  subsets: ['latin'],
  display: 'swap',
});

export const syne = Syne({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});