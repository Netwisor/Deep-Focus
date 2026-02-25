import React, { useEffect, useState } from 'react'
import { rtdb } from './firebase'
import { ref, onValue, runTransaction, push, serverTimestamp as rtdbTimestamp } from 'firebase/database'

export default function PostList() {
  const [posts, setPosts] = useState([])
  const [showComments, setShowComments] = useState({})
  const [comments, setComments] = useState({})
  const [commentText, setCommentText] = useState('')

  useEffect(() => {
    const postsRef = ref(rtdb, 'posts')
    const unsub = onValue(postsRef, (snap) => {
      const val = snap.val() || {}
      const arr = Object.keys(val).map(key => ({ id: key, ...val[key] }))
      arr.sort((a,b)=> (b.createdAt||0)-(a.createdAt||0))
      setPosts(arr)
    })
    return () => unsub()
  }, [])

  // Load comments when toggled on
  useEffect(() => {
    const listeners = []
    Object.keys(showComments).forEach(postId => {
      if (!showComments[postId]) return
      const cRef = ref(rtdb, `comments/${postId}`)
      const unsub = onValue(cRef, (snap) => {
        const val = snap.val() || {}
        const arr = Object.keys(val).map(k => ({ id: k, ...val[k] }))
        arr.sort((a,b)=> (b.createdAt||0)-(a.createdAt||0))
        setComments(prev => ({ ...prev, [postId]: arr }))
      })
      listeners.push(() => unsub())
    })
    return () => listeners.forEach(fn => fn())
  }, [showComments])


  return (
    <section className="posts">
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <ul>
          {posts.map((p) => (
            <li key={p.id}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <strong>{p.title}</strong>
                <div style={{display:'flex',gap:8,alignItems:'center'}}>
                  <button onClick={async ()=>{
                    const scoreRef = ref(rtdb, `posts/${p.id}/score`)
                    await runTransaction(scoreRef, (cur)=> (cur||0)+1)
                  }}>▲</button>
                  <div>Score: {p.score ?? 0}</div>
                  <button onClick={async ()=>{
                    const scoreRef = ref(rtdb, `posts/${p.id}/score`)
                    await runTransaction(scoreRef, (cur)=> (cur||0)-1)
                  }}>▼</button>
                </div>
              </div>

              <div style={{marginTop:8}}>
                <button onClick={()=>{
                  const now = !!showComments[p.id]
                  setShowComments(prev=> ({ ...prev, [p.id]: !now }))
                }}>{showComments[p.id] ? 'Hide' : 'Show'} comments</button>
              </div>

              {showComments[p.id] && (
                <div style={{marginTop:8}}>
                  <CommentsSection post={p} comments={comments[p.id] || []} commentText={commentText} setCommentText={setCommentText} setComments={setComments} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function CommentsSection({ post, comments, commentText, setCommentText, setComments }){
  async function submitComment(e){
    e.preventDefault()
    if (!commentText) return
    const cRef = ref(rtdb, `comments/${post.id}`)
    await push(cRef, { text: commentText, createdAt: rtdbTimestamp() })
    // realtime listener will update comments state
    setCommentText('')
    // RTDB listener will update comments state automatically
  }

  return (
    <div>
      <div style={{marginBottom:8}}>
        {comments.length === 0 ? <div>No comments</div> : (
          <ul>
            {comments.map(c=> (
              <li key={c.id}>{c.text}</li>
            ))}
          </ul>
        )}
      </div>
      <form onSubmit={submitComment} style={{display:'flex',gap:8}}>
        <input value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder="Write a comment" />
        <button type="submit">Comment</button>
      </form>
    </div>
  )
}
