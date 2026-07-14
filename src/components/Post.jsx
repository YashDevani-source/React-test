import React from 'react'
import api from '../utils/api.js'
import { useEffect, useState } from 'react'

const Post = () => {

    const [data, setData] = useState([])

    useEffect(() => {
        api.get('/posts').then(res => setData(res.data))
    }, [])

  return (
    <div>
      {                     
        data.map(post => (
            <div key={post.id}>
                <h1>{post.title}</h1>
                <p>{post.body}</p>
            </div>
        ))
      }
    </div>
  )
}

export default Post
