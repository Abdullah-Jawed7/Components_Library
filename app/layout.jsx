import "./globals.css"

export const metadata = {
  title: "SaaS UI Component Library",
  description: "Reusable components for MERN Stack SaaS projects",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
