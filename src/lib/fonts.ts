import { Bricolage_Grotesque, Geist } from 'next/font/google';

const display = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz'], variable: '--font-display', display: 'swap' });
const text = Geist({ subsets: ['latin'], variable: '--font-text', display: 'swap' });

export const fontClasses = `${display.variable} ${text.variable}`;
