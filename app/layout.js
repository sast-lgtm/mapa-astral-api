export const metadata = {
  title: 'Mapa Astral IA',
  description: 'Mapa Astral gerado com IA (ChatGPT)',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-950">
        {children}
      </body>
    </html>
  );
}
