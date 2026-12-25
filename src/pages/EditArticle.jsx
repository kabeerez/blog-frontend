import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { HTTPError } from "ky";
import api from "../lib/ky";

export default function EditArticle() {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        let ignore = false;

        async function fetchArticle() {
            setLoading(true);
            setError(null);

            try {
                const res = await api.get(`/article/${id}`).json();
                if (ignore) return;
                const data = res?.article || res?.data || res;
                setTitle(data?.title || "");
                setText(data?.text || "");
            } catch (err) {
                if (ignore) return;
                if (err instanceof HTTPError) {
                    const message =
                        (typeof err.data === "object" && (err.data?.message || err.data?.error)) ||
                        (typeof err.data === "string" && err.data) ||
                        `Request failed (${err.response.status})`;
                    setError(message);
                } else {
                    setError("Network error — please try again.");
                }
            } finally {
                if (!ignore) setLoading(false);
            }
        }

        fetchArticle();
        return () => {
            ignore = true;
        };
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);
        setIsSubmitting(true);

        try {
            await api.put(`/article/${id}`, { json: { text } }).json();
            setSuccess(true);
        } catch (err) {
            if (err instanceof HTTPError) {
                const message =
                    (typeof err.data === "object" && (err.data?.message || err.data?.error)) ||
                    (typeof err.data === "string" && err.data) ||
                    `Request failed (${err.response.status})`;
                setError(message);
            } else {
                setError("Network error — please try again.");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mt-4" style={{ maxWidth: "640px" }}>
            <div className="mb-3">
                <Link to={`/articles/${id}`} className="text-decoration-none">
                    &larr; Back to Article
                </Link>
            </div>

            <h2 className="mb-3">Edit Article</h2>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success" role="alert">
                    Article updated successfully.
                </div>
            )}

            {loading ? (
                <p>Loading article...</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    {title && <h5 className="mb-3 text-muted">{title}</h5>}

                    <div className="mb-3">
                        <label htmlFor="text" className="form-label">
                            Content
                        </label>
                        <textarea
                            id="text"
                            name="text"
                            className="form-control"
                            rows="8"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Update your article..."
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : "Save Changes"}
                    </button>
                </form>
            )}
        </div>
    );
}
