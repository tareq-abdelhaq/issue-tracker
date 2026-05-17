'use server'

import { z } from 'zod'

import { updateTag } from 'next/cache'

import { getCurrentUser } from '@/lib/dal'
import { mockDelay } from '@/lib/utils'

import { db } from '@/db'
import { issues } from '@/db/schema'
import { eq } from 'drizzle-orm'

export interface ActionResponse {
  success: boolean
  message: string
  errors?: Record<string, string[]>
  error?: string
}
const IssueSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be less than 100 characters'),

  description: z.string().optional().nullable(),

  status: z.enum(['backlog', 'todo', 'in_progress', 'done'], {
    errorMap: () => ({ message: 'Please select a valid status' }),
  }),

  priority: z.enum(['low', 'medium', 'high'], {
    errorMap: () => ({ message: 'Please select a valid priority' }),
  }),
  userId: z.string().min(1, 'User ID is required'),
})

const PartialIssueSchema = IssueSchema.partial()

type IssueData = z.infer<typeof IssueSchema>

export async function createIssue(data: IssueData): Promise<ActionResponse> {
  let userId: string | undefined

  try {
    // Security check - ensure user is authenticated
    const user = await getCurrentUser()
    if (!user) {
      return {
        success: false,
        message: 'Unauthorized access',
        error: 'Unauthorized',
      }
    }
    userId = user.id

    // Validate with Zod
    const validationResult = IssueSchema.safeParse(data)
    if (!validationResult.success) {
      return {
        success: false,
        message: 'Please Enter Valid Issue Data',
        errors: validationResult.error.flatten().fieldErrors,
      }
    }

    // Create issue with validated data
    const validatedData = validationResult.data
    await db.insert(issues).values({
      title: validatedData.title,
      description: validatedData.description || null,
      status: validatedData.status,
      priority: validatedData.priority,
      userId: validatedData.userId,
    })

    return { success: true, message: 'Issue created successfully' }
  } catch (error) {
    console.error('Error creating issue:', error)
    return {
      success: false,
      message: 'An error occurred while creating the issue',
      error: 'Failed to create issue',
    }
  } finally {
    updateTag(`issues-${userId}`)
  }
}

export async function updateIssue(
  id: number,
  data: Partial<IssueData>,
): Promise<ActionResponse> {
  let userId: string | undefined
  await mockDelay(700)
  try {
    // Security check - ensure user is authenticated
    const user = await getCurrentUser()
    if (!user) {
      return {
        success: false,
        message: 'Unauthorized access',
        error: 'Unauthorized',
      }
    }
    userId = user.id

    // Allow partial validation for updates
    const validationResult = PartialIssueSchema.safeParse(data)

    if (!validationResult.success) {
      return {
        success: false,
        message: 'Validation failed',
        errors: validationResult.error.flatten().fieldErrors,
      }
    }

    // Type safe update object with validated data
    const validatedData = validationResult.data
    const updateData = Object.fromEntries(
      Object.entries(validatedData).filter(([_, v]) => v !== undefined),
    )

    // Update issue
    await db.update(issues).set(updateData).where(eq(issues.id, id))

    return { success: true, message: 'Issue updated successfully' }
  } catch (error) {
    console.error('Error updating issue:', error)
    return {
      success: false,
      message: 'An error occurred while updating the issue',
      error: 'Failed to update issue',
    }
  } finally {
    updateTag(`issues-${userId}`)
  }
}

export async function deleteIssue(id: number) {
  let userId: string | undefined

  try {
    // Simulate Server Late Response
    await mockDelay(700)
    const user = await getCurrentUser()
    if (!user) {
      return {
        success: false,
        message: 'Unauthorized Access',
        error: 'Unauthorized',
      }
    }
    userId = user.id

    await db.delete(issues).where(eq(issues.id, id))
    return {
      success: true,
      message: 'Issue deleted successfully!',
    }
  } catch (err) {
    console.log('Error Deleting Issue:', err)
    return {
      success: false,
      message: 'An error occurred while deleting the issue',
      error: 'Failed to delete issue',
    }
  } finally {
    updateTag(`issues-${userId}`)
  }
}
