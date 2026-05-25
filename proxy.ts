import { NextRequest, NextResponse } from 'next/server'

import { getSession } from './lib/auth'

export async function proxy(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/api')) {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({
        success: false,
        message: 'Authorization is required',
        status: 401,
      })
    }
  } else {
    console.log('Never Reaches so far ..')
  }
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/api/:path((?!auth/).*)*', // Match /api/* but exclude /api/auth/*
  ],
}
