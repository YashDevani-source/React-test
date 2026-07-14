import { useState } from 'react'
import api from '../utils/api.js'
import toast from 'react-hot-toast'

const UpdatePost = () => {
  const [data, setData] = useState({id: ''})

    const handleSubmit = async (e) => {
        e.preventDefault()
        const res = await api.delete(`/posts/${data.id}`)
        console.log(res.data)

        toast.success('Post Delete successfully')
    }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Delete Post by Id</h1> 
        <label htmlFor='id'>userId</label>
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
