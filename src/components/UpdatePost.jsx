import { useState } from 'react'
import api from '../utils/api.js'
import toast from 'react-hot-toast'

const UpdatePost = () => {
  const [data, setData] = useState({ id: '', title: '', body: '' })

    const handleSubmit = async (e) => {
        e.preventDefault()
        const res = await api.put(`/posts/${data.id}`, data)
        console.log(res.data)

        toast.success('Post Update successfully')
    }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Update Post</h1> 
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
        <label htmlFor='id'>id</label>
        <input
          type="text"
          name="id"
          id="id"
          value={data.userId}
          onChange={(e) => setData((prev) => ({  id: e.target.value }))}
        />
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default UpdatePost
