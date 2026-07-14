import React from 'react'
import Post from './components/Post.jsx'
import PostById from './components/PostById.jsx'
import { Link, Routes, Route } from 'react-router-dom'
import CreatePost from './components/CreatePost.jsx'
import DeletePost from './components/DeletePost.jsx'
import UpdatePost from './components/UpdatePost.jsx'

const App = () => {
  return (
    <>
      <nav style={{display: 'flex', justifyContent: "center", gap:"10px"}}>
        <div>
          <Link to="/">Home</Link>{' '}
        </div>
        <div>
          <Link to="/posts">Posts</Link>
        </div>
        <div>
          <Link to='/posts/1'>Post-By-Id</Link>
        </div>
        <div>
          <Link to='/create-post'>Create-post</Link>
        </div>
        <div>
          <Link to='/delete-post'>delete-post</Link>
        </div>
        <div>
          <Link to='/update-post'>Update-post</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Home page</h1>} />
        <Route path="/posts" element={<Post />} />
        <Route path="/posts/:id" element={<PostById />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/delete-post" element={<DeletePost />} />
        <Route path="/update-post" element={<UpdatePost />} />



      </Routes>
    </>
  )
}

export default App
