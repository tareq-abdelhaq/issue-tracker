import { redirect } from 'next/navigation'

import { getCurrentUser } from '@/lib/dal'

import IssueForm from './IssueForm'

async function NewIssue() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/signin')
  }

  return <IssueForm userId={user.id} />
}

export default NewIssue
