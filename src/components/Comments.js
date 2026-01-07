import axios from 'axios'
import React, { useEffect, useState } from 'react'

const API_URL="https://jsonplaceholder.typicode.com/comments"

function Comments() {
    const[comments,setComments]=useState([])
    const[title,setTitle]=useState("")
    const[body,setBody]=useState("")

    useEffect(()=>{
        axios.get(API_URL)
        .then(res=>{
            setComments(res.data.slice(0,6))
        })
    },[])
    const addComment=()=>{
         if (!title || !body) {
      alert("Fields should not be empty!!!")
      return
    }
    axios.comment(API_URL,{
        title,
      body,
      userId: 1
    })
    .then(res=>{
        setComments([...comments,res.data])
        setTitle("")
        setBody("")
        alert("Comment Added Successfully!!")
    })
    }
  return (
   <div>
      <h3>Comment List</h3>

      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>ID</th>
            <th>TITLE</th>
            <th>BODY</th>
          </tr>
        </thead>

        <tbody>
          {comments.map(comment => (
            <tr key={comment.id}>
              <td>{comment.id}</td>
              <td>{comment.name}</td>
              <td>{comment.body}</td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td>
              <button
                className='btn btn-success'
                onClick={addComment}
              >
                Add Comment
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

export default Comments