import './globals.css'

export const metadata = {
  title: 'STATESHIFT PROTOCOL',
  description: 'Nervous System × Sonic Architecture - MuseShift',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
