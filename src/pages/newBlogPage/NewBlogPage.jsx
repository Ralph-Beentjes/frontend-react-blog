import {useState} from "react";
import './NewBlogPage.css'
import ReadTimer from "../../helpers/ReadTimer.jsx";
import {useNavigate} from "react-router-dom";

function NewBlogPage() {
    const navigate = useNavigate();
    const [formState, setFormState] = useState({
        title: '',
        subtitle: '',
        author: '',
        content: '',
        created: new Date(),
        readTime: 0,
        comments: 0,
        shares: 0,
    })

    function submitFormState(e) {
        e.preventDefault();
        console.log(formState);
        navigate("/all-blogs");
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormState(prevState => ({
            ...prevState,
            [name]: value,
            readTime: name === 'content' ? ReadTimer(value) : prevState.readTime,
        }));
    }

    return (
        <div className="blog-page">
            <h2 className="blogpost-header">Post toevoegen</h2>
            <form className="blog-form" onSubmit={submitFormState}>
                <div className="label-input-container">
                    <label htmlFor="title" className="form-label">Titel: </label>
                    <input type="text" name="title" value={formState.title} onChange={handleChange} required />
                </div>
                <div className="label-input-container">
                    <label htmlFor="subtitle" className="form-label">Subtitel: </label>
                    <input type="text" name="subtitle" value={formState.subtitle} onChange={handleChange} required />
                </div>
                <div className="label-input-container">
                    <label htmlFor="author" className="form-label">Author: </label>
                    <input type="text" name="author" value={formState.author} onChange={handleChange} required />
                </div>
                <div className="label-input-container">
                    <label htmlFor="content" className="form-label">Content: </label>
                    <textarea name="content" value={formState.content} onChange={handleChange} minLength={300} maxLength={2000} rows={10} required />
                </div>
                <div className="form-button-container">
                    <button type="submit">Verzenden</button>
                </div>
            </form>
        </div>
    )
}

export default NewBlogPage;