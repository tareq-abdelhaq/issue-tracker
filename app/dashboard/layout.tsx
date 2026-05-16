import { Suspense } from 'react'

import Navigation from '@/app/components/Navigation'
import DashboardSkeleton from '@/app/components/DashboardSkeleton'
import { getCurrentUser } from '@/lib/dal'
import { redirect } from 'next/navigation'

async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/signin')
  }
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pl-16 md:pl-64 pt-0 min-h-screen">
        <div className="max-w-6xl mx-auto p-4 md:p-8">
          <Suspense fallback={<DashboardSkeleton />}>{children}</Suspense>
        </div>
      </main>
    </div>
  )
}

export default DashboardLayout
