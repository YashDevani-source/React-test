import { useState } from 'react'
import api from '../utils/api.js'
import toast from 'react-hot-toast'

const CreatePost = () => {
  const [data, setData] = useState({ title: '', body: '', userId: '' })

    const handleSubmit = async (e) => {
        e.preventDefault()
        const res = await api.post('/posts', data)
        console.log(res.data)

        toast.success('Post created successfully')
    }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Create Post</h1> 
        <label htmlFor="title">Title</label>
        <input
          type="text"
          name="title"
          id="title"
          value={data.title}
          onChange={(e) => setData((prev) => ({ title: e.target.value }))}
        />
        <label htmlFor="body">Body</label>
        <input
          type="text"
          name="body"
          id="body"
          value={data.body}
          onChange={(e) => setData((prev) => ({  body: e.target.value }))}
        />
        <label htmlFor='userId'>userId</label>
        <input
          type="text"
          name="userId"
          id="userId"
          value={data.userId}
          onChange={(e) => setData((prev) => ({  userId: e.target.value }))}
        />
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default CreatePost
