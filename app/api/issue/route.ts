import { NextRequest, NextResponse } from 'next/server'

import { db } from '@/db'
import { issues } from '@/db/schema'
import { eq } from 'drizzle-orm'

import { IssueSchema } from '@/app/data-models/issue'

import { getCurrentUser } from '@/lib/dal'

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized Access', status: 401 })
    }
    const userIssues = await db.query.issues.findMany({
      where: eq(issues.userId, user.id),
      with: { user: true },
      orderBy: (issues, { desc }) => desc(issues.createdAt),
    })
    return NextResponse.json(userIssues)
  } catch (err) {
    console.log('Error while getting all issues: ', err)
    return NextResponse.json({ error: 'Failed to fetch issues', status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized Access', status: 401 })
    }

    const data = await req.json()

    const validationRes = IssueSchema.safeParse(data)
    if (!validationRes.success) {
      return NextResponse.json({
        error: 'Invalid data',
        errors: validationRes.error.flatten().fieldErrors,
        status: 400,
      })
    }

    const issueData = validationRes.data

    const [newIssue] = await db
      .insert(issues)
      .values({
        title: issueData.title,
        description: issueData.description,
        status: issueData.status,
        priority: issueData.priority,
        userId: user.id,
      })
      .returning()

    return NextResponse.json({
      message: 'Issue created successfully',
      status: 201,
      issue: newIssue,
    })
  } catch (err) {
    console.log('Failed to create issue: ', err)
    return NextResponse.json({ error: 'Failed to create issue', status: 500 })
  }
}
