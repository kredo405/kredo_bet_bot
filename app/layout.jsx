import './globals.css';

export const metadata = {
  title: 'Jarvis Agent Dashboard',
  description: 'Панель управления n8n-агентом в стиле JARVIS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
