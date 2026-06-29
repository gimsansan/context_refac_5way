import { memo } from 'react'
import { useAppContext, useUser } from '../context/contexts.jsx'
import { useRenderCount } from '../hooks/useRenderCount.js'

function ProfileView({ user }) {
  const renders = useRenderCount('Profile')
  return (
    <div className="panel">
      <h2>Profile (user만 사용)</h2>
      <p>
        렌더: <span className="badge">{renders}</span>
      </p>
      <p>user: {user}</p>
    </div>
  )
}

export const ProfileBefore = memo(function ProfileBefore() {
  const { user } = useAppContext()
  return <ProfileView user={user} />
})

export const ProfileAfter = memo(function ProfileAfter() {
  const { user } = useUser()
  return <ProfileView user={user} />
})
