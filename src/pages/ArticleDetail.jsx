import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { HTTPError } from "ky";
import api from "../lib/ky";

export default function ArticleDetail() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function fetchArticle() {
            setLoading(true);
            setError(null);

            try {
                const res = await api.get(`/article/${id}`).json();
                if (ignore) return;
                setArticle(res?.article || res?.data || res);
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

    return (
        <div className="container mt-4" style={{ maxWidth: "720px" }}>
            <div className="mb-3">
                <Link to="/articles" className="text-decoration-none">
                    &larr; Back to Articles
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {loading ? (
                <p>Loading article...</p>
            ) : article ? (
                <div>
                    <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                        <h2 className="mb-0">{article.title || `Article #${id}`}</h2>
                        <Link to={`/articles/${id}/edit`} className="btn btn-outline-primary btn-sm flex-shrink-0">
                            Edit
                        </Link>
                    </div>
                    <p style={{ whiteSpace: "pre-wrap" }}>{article.text}</p>
                </div>
            ) : null}
        </div>
    );
}
