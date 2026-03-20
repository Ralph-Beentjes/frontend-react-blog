import './HomePage.css';
import posts from '../../constants/data.json';
import {useEffect, useState} from "react";
import {NavLink} from "react-router-dom";

function HomePage(){
    const [blogposts, setBlogposts] = useState([]);

    useEffect(() => {
        setBlogposts(posts);
    }, []);

    console.log(blogposts);

    return (
        <div className="home-page">
            <h1>Bij Blogventure geloven we in de kracht van woorden*</h1>
            {blogposts.length > 0 && <ul className="posts-list">
                {blogposts.map((post) =>(
                    <li key={post.id}>
                        <div>
                            <NavLink to={`/posts/${post.id}`}>
                                <h3>{post.title} ({post.author})</h3>
                            </NavLink>
                            <p>{post.comments} reacties - {post.shares} keer gedeeld</p>
                        </div>
                    </li>
                ))}
            </ul>}
            {blogposts.length === 0 && <p>Er gaat iets mis!</p>}
        </div>
    )
}

export default HomePage;