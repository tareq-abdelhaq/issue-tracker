import { NextRequest, NextResponse } from 'next/server'

import { SignInSchema } from '@/app/actions/auth'
import { getUserByEmail } from '@/lib/dal'
import { verifyPassword, createSession } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const data = await req.json()

    if (!data.email || !data.password) {
      return NextResponse.json({ error: 'Invalid data', status: '400' })
    }
    const user = await getUserByEmail(data.email)
    if (!user) {
      return NextResponse.json({
        error: 'Invalid username/password',
        status: '400',
      })
    }

    const isPasswordValid = verifyPassword(data.password, user.password)
    if (!isPasswordValid) {
      return NextResponse.json({
        error: 'Invalid username/password',
        status: '400',
      })
    }

    await createSession(user.id)

    return NextResponse.json({
      message: 'signed in successfully',
      status: 200,
    })
  } catch (err) {
    console.log('Error while signing in: ', err)
    return NextResponse.json({ error: 'Failed to sign in', status: 500 })
  }
}
