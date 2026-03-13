import {NavLink, useParams} from "react-router-dom";
import posts from '../../constants/data.json';
import dateConverter from "../../helpers/DateConverter.jsx";
import './BlogPage.css';

function BlogPage() {
    const { id } = useParams();

    const post = posts.find(post => post.id === Number(id));

    console.log({posts})

    return (
        <>
            <div className="blog-post">
                <h2>{post.title} ({post.readTime} minuten)</h2>
                <h3>{post.subtitle}</h3>
                <p>Geschreven door {post.author} op {dateConverter(post.created)}</p>
                <p>{post.content}</p>
                <p>{post.comments} reacties - {post.shares} keer gedeeld</p>
                <NavLink to="/all-blogs">Terug naar de overzichtspagina</NavLink>
            </div>
        </>
    )
}

export default BlogPage;