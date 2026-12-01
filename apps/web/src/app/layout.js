import './globals.css'

export const metadata = {
  title: 'Fantasy Garo FC',
  description: 'El fantasy del Garo FC.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
