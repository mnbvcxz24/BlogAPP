import { useBlogpostsContext } from '../hooks/UseBlogpostsContext';

const BlogpostContent = ({ blogpost }) => {
    const { dispatch } = useBlogpostsContext();

    // Function for post time
    const timeAgo = (dateString) => {
        const now = new Date();
        const postDate = new Date(dateString);
        const diffMs = now - postDate;
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHr = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHr / 24);

        if (diffSec < 60) return `${diffSec} seconds ago`;
        if (diffMin < 60) return `${diffMin} minutes ago`;
        if (diffHr < 24) return `${diffHr} hours ago`;
        if (diffDay < 7) return `${diffDay} days ago`;
        return postDate.toLocaleDateString();
    };

    const handleClick = async () => {
        const response = await fetch('/api/blogposts/' + blogpost._id, {
            method: 'DELETE'
        })

        const json = await response.json()

        if (response.ok) {
            dispatch({ type: 'DELETE_BLOGPOST', payload: json });
        }
    };

    return (
        <div className="blogpost-content">
            <h4>{blogpost.title}</h4>
            <p>{timeAgo(blogpost.createdAt)}</p>
            <p>{blogpost.content}</p>
            <span onClick={handleClick}>Delete</span>
        </div>
    )
}

export default BlogpostContent