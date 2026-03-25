import './globals.css'
import { AppProvider } from '@/context/AppContext'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'Kings Spark ⚡ — Royal Flavours · Smart QR Ordering',
  description: 'Premium restaurant ordering system by Kings Spark',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          {children}
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                fontFamily: "'DM Sans', system-ui, sans-serif",
                borderRadius: '12px',
                boxShadow: '0 4px 16px rgba(14,165,233,.15)',
              },
              success: { iconTheme: { primary: '#0ea5e9', secondary: '#fff' } },
            }}
          />
        </AppProvider>
      </body>
    </html>
  )
}
