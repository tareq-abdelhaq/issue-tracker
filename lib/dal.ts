import { db } from '@/db'
import { eq } from 'drizzle-orm'
import { users } from '@/db/schema'
import { getSession } from './auth'
import { mockDelay } from './utils'
// import { getSession } from './auth'
// import { cache } from 'react'
// import { unstable_cacheTag as cacheTag } from 'next/cache'

// Current user
export async function getCurrentUser() {
  await mockDelay(500)
  const session = await getSession()

  if (!session) return null

  try {
    const results = await db
      .select()
      .from(users)
      .where(eq(users.id, session.userId))

    return results[0] || null
  } catch (err) {
    console.log('Error getting user by ID:', err)
    return null
  }
}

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

// Get Issues related to user
export async function getIssues() {
  await mockDelay(500)
  try {
    const session = await getSession()

    if (!session) {
      throw new Error('unauthorized')
    }
    const issues = await db.query.issues.findMany({
      where: (issues) => eq(issues.userId, session.userId),
      with: { user: true },
      orderBy: (issues, { desc }) => [desc(issues.createdAt)],
    })
    return issues
  } catch (err) {
    console.log('Error fetching issues:', err)
    throw new Error('Failed to fetch issues')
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
