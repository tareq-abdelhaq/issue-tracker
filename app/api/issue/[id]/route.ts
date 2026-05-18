import { NextRequest, NextResponse } from 'next/server'

import { db } from '@/db'
import { issues } from '@/db/schema'

import { eq } from 'drizzle-orm'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params

    const issue = await db.query.issues.findFirst({
      where: eq(issues.id, parseInt(id)),
    })

    if (!issue) {
      return NextResponse.json({
        error: 'Failed to fetch Issue',
        status: '404',
      })
    }

    return NextResponse.json(issue)
  } catch (err) {
    console.log('Failed to fetch issue', err)
    return NextResponse.json({ error: 'Failed to fetch issue', status: 500 })
  }
}
