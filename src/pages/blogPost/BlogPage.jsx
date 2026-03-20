import {NavLink, useParams} from "react-router-dom";
import posts from '../../constants/data.json';
import dateConverter from "../../helpers/DateConverter.jsx";
import './BlogPage.css';
import {useEffect, useState} from "react";

function BlogPage() {
    const [blogpost, setBlogpost] = useState({});
    const { id } = useParams();

    const post = posts.find(post => post.id === Number(id));
    
    useEffect(() => {
        setBlogpost(post);
    }, []);

    console.log({posts})

    return (
        <>
            {blogpost?.title && <div className="blog-post">
                <h2>{blogpost.title} ({blogpost.readTime} minuten)</h2>
                <h3>{blogpost.subtitle}</h3>
                <p>Geschreven door {blogpost.author} op {dateConverter(blogpost.created)}</p>
                <p>{blogpost.content}</p>
                <p>{blogpost.comments} reacties - {blogpost.shares} keer gedeeld</p>
                <NavLink to="/all-blogs">Terug naar de overzichtspagina</NavLink>
            </div>}
            {!blogpost && <p>Er gaat iets mis!</p>}
        </>
    )
}

export default BlogPage;