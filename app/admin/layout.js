import AdminLayout from '@/components/admin/AdminLayout'

export const metadata = { title: 'Admin — Kings Spark' }

export default function Layout({ children }) {
  return <AdminLayout>{children}</AdminLayout>
}
