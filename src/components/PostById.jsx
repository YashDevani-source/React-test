import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../utils/api.js'
import toast from 'react-hot-toast'

const PostById = () => {
  const { id: paramId } = useParams()
  const [postId, setPostId] = useState(paramId ?? '')
  const [data, setData] = useState(null)

  const getDataById = async (currentId) => {
    if (!currentId || typeof currentId !== 'string') {
      toast.error('Please enter a valid post id')
      return
    }

    const res = await api.get(`/posts/${currentId}`)
    setData(res.data)
  }

  useEffect(() => {
    if (paramId) {
      setPostId(paramId)
      getDataById(paramId)
    }
  }, [paramId])

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
        <input
          type="text"
          value={postId}
          onChange={(e) => setPostId(e.target.value)}
        />
        <button onClick={() => getDataById(int)}>Search</button>
      </div>

      {data && (
        <div>
          <div>{data.title}</div>
          <div>{data.body}</div>
        </div>
      )}
    </>
  )
}

export default PostById

