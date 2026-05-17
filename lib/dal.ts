import { db } from '@/db'
import { eq } from 'drizzle-orm'
import { users, issues } from '@/db/schema'
import { getSession } from './auth'
import { mockDelay } from './utils'
import { cacheTag } from 'next/cache'
import { cache } from 'react'

// Current user
export const getCurrentUser = cache(async function () {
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
})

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

export async function getIssueForUser(userId: string) {
  'use cache'
  cacheTag(`issues-${userId}`)
  try {
    const issues = await db.query.issues.findMany({
      where: (issues) => eq(issues.userId, userId),
      with: { user: true },
      orderBy: (issues, { desc }) => [desc(issues.createdAt)],
    })
    return issues
  } catch (err) {
    console.log('Error fetching issues:', err)
    throw new Error('Failed to fetch issues')
  }
}

// Get Issues related to user
export async function getIssues() {
  const session = await getSession()
  if (!session) {
    throw new Error('Unauthenticated')
  }
  return getIssueForUser(session.userId)
}

// Get Issue Details
export async function getIssue(id: number) {
  try {
    await mockDelay(700)
    const result = await db.query.issues.findFirst({
      where: eq(issues.id, id),
      with: { user: true },
    })
    return result
  } catch (err) {
    console.log(`Error fetching issue ${id}`, err)
    throw new Error('Failed to fetch issue')
  }
}
