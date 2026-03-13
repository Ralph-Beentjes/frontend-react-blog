import posts from '../../constants/data.json';
import {NavLink} from "react-router-dom";
import './OverviewPage.css'

function OverviewPage(){
    console.log({posts});

    return (
        <>
        <div className="overview-page">
            <h2 className="overview-header">Bekijk alle {posts.length} posts op het platform</h2>
            <ul className="posts-list">
                {posts.map((post) =>(
                    <li key={post.id}>
                        <div>
                            <NavLink to={`/posts/${post.id}`}>
                                <h3>{post.title} ({post.author})</h3>
                            </NavLink>
                            <p>{post.comments} reacties - {post.shares} keer gedeeld</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
        </>
    )
}

export default OverviewPage;