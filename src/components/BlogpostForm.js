import { useState } from "react"
import { useBlogpostsContext } from "../hooks/UseBlogpostsContext"

const BlogpostForm = () => {
    const { dispatch } = useBlogpostsContext()

    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [error, setError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()

        const blogpost = { title, content }

        const response = await fetch('api/blogposts', {
            method: 'POST',
            body: JSON.stringify(blogpost),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        const json = await response.json()
        if (!response.ok) {
            setError(json.error)
        }
        if (response.ok) {
            setTitle('')
            setContent('')
            setError(null)
            console.log('new post added', json)
            dispatch({ type: 'CREATE_BLOGPOST', payload: json })
        }
    }
    return (
        <form className="createPost" onSubmit={handleSubmit}>
            <h3>Add new post</h3>
            <label>Post title: </label>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <label>Post content: </label>
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button>POST</button>
            {error && <div className="error">{error}</div>}
        </form>
    )
}

export default BlogpostForm