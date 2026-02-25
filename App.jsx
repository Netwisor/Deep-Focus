import React, { useEffect, useState } from 'react'
import { auth, rtdb } from './firebase'
import { signInAnonymously, signOut, onAuthStateChanged } from 'firebase/auth'
import PostList from './PostList'
import { ref, push, serverTimestamp as rtdbTimestamp } from 'firebase/database'

export default function App() {
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [backend, setBackend] = useState('realtime')

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u))
  }, [])

  async function handleAnonSignIn() {
    await signInAnonymously(auth)
  }

  function handleSignOut() {
    signOut(auth)
  }

  async function createPost(e) {
    e.preventDefault()
    if (!title) return
    const author = user?.uid || null
    const postsRef = ref(rtdb, 'posts')
    await push(postsRef, { title, author, createdAt: rtdbTimestamp(), score: 0 })
    setTitle('')
  }

  return (
    <div className="app">
      <header>
        <h1>Reddit-like (Firebase)</h1>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <label style={{fontSize:14,marginRight:6}}>Backend:</label>
          <select value={backend} onChange={(e)=>setBackend(e.target.value)}>
            <option value="firestore">Firestore</option>
            <option value="realtime">Realtime DB</option>
          </select>
        </div>
        {user ? (
          <div>
            <span>UID: {user.uid}</span>
            <button onClick={handleSignOut}>Sign out</button>
          </div>
        ) : (
          <button onClick={handleAnonSignIn}>Sign in (anonymous)</button>
        )}
      </header>

      <main>
        <section className="create-post">
          <form onSubmit={createPost}>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title" />
            <button type="submit">Create Post</button>
          </form>
        </section>

        <PostList />
      </main>
    </div>
  )
}
