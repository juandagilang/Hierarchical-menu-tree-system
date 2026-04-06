import "./globals.css";
import 'element-plus/dist/index.css';

export const metadata = {
  title: "Menu Tree System",
  description: "Hierarchical menu tree management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
