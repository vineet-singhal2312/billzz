import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Billzz - Simple Bill Calculator',
    description: 'A simple and elegant bill calculator for mobile and desktop',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
