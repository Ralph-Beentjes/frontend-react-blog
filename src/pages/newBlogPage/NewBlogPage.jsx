import {useState} from "react";
import './NewBlogPage.css'
import ReadTimer from "../../helpers/ReadTimer.jsx";
import axios from "axios";
import Alert from '@mui/material/Alert';
import { Link } from 'react-router-dom';

function NewBlogPage() {
    const [alert, toggleAlert] = useState(false);
    const [alertWrong, toggleAlertWrong] = useState(false);
    const [newPostId, setNewPostId] = useState(null);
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

    async function submitFormState(e) {
        e.preventDefault();
        toggleAlertWrong(false);
        try {
            const response = await axios.post('https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts', {
                title: formState.title,
                subtitle: formState.subtitle,
                author: formState.author,
                content: formState.content,
                created: new Date(),
                readTime: 0,
                comments: 0,
                shares: 0,
            }, { headers: {
                    Accept: 'application/json',
                    'novi-education-project-id': '2eacacd0-4cc3-4c05-8b86-ae7fa8bed51e'
                }});
            console.log(response);
            setNewPostId(response.data.id);
            toggleAlert(true);
        } catch(e) {
            console.error(e);
            toggleAlertWrong(true);
        }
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
            {alert && <Alert severity="success">De blogpost is succesvol toegevoegd. Je kunt deze <Link to={`/posts/${newPostId}`}>hier bekijken</Link>.</Alert>}
            {alertWrong && <Alert severity="error">Er ging iets mis, probeer het opnieuw.</Alert>}
        </div>
    )
}

export default NewBlogPage;