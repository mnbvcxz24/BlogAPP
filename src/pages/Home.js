import { useEffect } from "react"
import { useBlogpostsContext } from "../hooks/UseBlogpostsContext"

// compenents
import BlogpostContent from '../components/BlogpostContent'
import BlogpostForm from '../components/BlogpostForm'

const Home = () => {
    const { blogposts, dispatch } = useBlogpostsContext()

    useEffect(() => {
        const fetchBlogposts = async () => {
            const response = await fetch('/api/blogposts')
            const json = await response.json()

            if (response.ok) {
                dispatch({ type: 'SET_BLOGPOSTS', payload: json })
            }
        }
        fetchBlogposts()
    }, [])

    return (
        <div className="home">
            <div className="blogposts">
                {blogposts && blogposts.map((blogpost) => (
                    <BlogpostContent key={blogpost._id} blogpost={blogpost} />
                ))}
            </div>
            <BlogpostForm />
        </div>
    )
}

export default Home