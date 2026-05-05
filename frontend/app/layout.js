import './globals.css';

export const metadata = {
  title: 'Triply - One Stop Travel Solution',
  description: 'Find trending places, plan trips together, and manage your budget',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
