import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = "https://jsonplaceholder.typicode.com/posts"

function Posts() {
  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")

  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        setPosts(res.data.slice(0, 5))
      })
  }, [])

  const addPost = () => {
    if (!title || !body) {
      alert("Fields should not be empty!!!")
      return
    }

    axios.post(API_URL, {
      title,
      body,
      userId: 1
    })
    .then(res => {
      setPosts([...posts, res.data])
      setTitle("")
      setBody("")
      alert("Post Added Successfully!!")
    })
  }

  return (
    <div>
      <h3>Post List</h3>

      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>ID</th>
            <th>TITLE</th>
            <th>BODY</th>
          </tr>
        </thead>

        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td>
              <button
                className='btn btn-success'
                onClick={addPost}
              >
                Add Post
              </button>
            </td>
            <td>
              <input
                className='form-control'
                placeholder='Enter title'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </td>
            <td>
              <input
                className='form-control'
                placeholder='Enter body'
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default Posts
