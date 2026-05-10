import { db } from '@/db'
import { eq } from 'drizzle-orm'
import { users } from '@/db/schema'
// import { getSession } from './auth'
// import { cache } from 'react'
// import { mockDelay } from './utils'
// import { unstable_cacheTag as cacheTag } from 'next/cache'

// // Current user
// export const getCurrentUser = cache(async () => {
//   const session = await getSession()
//   if (!session) return null

//   // Skip database query during prerendering if we don't have a session
//   // hack until we have PPR https://nextjs.org/docs/app/building-your-application/rendering/partial-prerendering
//   if (
//     typeof window === 'undefined' &&
//     process.env.NEXT_PHASE === 'phase-production-build'
//   ) {
//     return null
//   }

//   await mockDelay(700)
//   try {
//     const result = await db
//       .select()
//       .from(users)
//       .where(eq(users.id, session.userId))

//     return result[0] || null
//   } catch (error) {
//     console.error('Error getting user by ID:', error)
//     return null
//   }
// })

// Get user by email
export async function getUserByEmail(email: string) {
  try {
    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    })
    return user || null
  } catch (err) {
    console.log('Error getting user by email:', err)
    return null
  }
}

// // Fetcher functions for React Query
// export async function getIssue(id: number) {
//   try {
//     await mockDelay(700)
//     const result = await db.query.issues.findFirst({
//       where: eq(issues.id, id),
//       with: {
//         user: true,
//       },
//     })
//     return result
//   } catch (error) {
//     console.error(`Error fetching issue ${id}:`, error)
//     throw new Error('Failed to fetch issue')
//   }
// }

// export async function getIssues() {
//   'use cache'
//   cacheTag('issues')
//   try {
//     await mockDelay(700)
//     const result = await db.query.issues.findMany({
//       with: {
//         user: true,
//       },
//       orderBy: (issues, { desc }) => [desc(issues.createdAt)],
//     })
//     return result
//   } catch (error) {
//     console.error('Error fetching issues:', error)
//     throw new Error('Failed to fetch issues')
//   }
// }
