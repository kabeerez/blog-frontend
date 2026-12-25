import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HTTPError } from "ky";
import api from "../lib/ky";

export default function Articles() {
    const [articles, setArticles] = useState([]);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const limit = 10;

    useEffect(() => {
        let ignore = false;

        async function fetchArticles() {
            setLoading(true);
            setError(null);

            try {
                const searchParams = { page, limit };
                if (query.trim()) {
                    searchParams.search = query.trim();
                }

                const res = await api.get("/article/", { searchParams, headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }   }).json();
                if (ignore) return;

                const list = Array.isArray(res)
                    ? res
                    : res?.articles || res?.data || res?.items || [];
                setArticles(list);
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

        fetchArticles();
        return () => {
            ignore = true;
        };
    }, [page, query]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setPage(1);
        setQuery(search);
    };

    return (
        <div className="container mt-4" style={{ maxWidth: "800px" }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="mb-0">Articles</h2>
                <Link to="/articles/new" className="btn btn-primary btn-sm">
                    Create Article
                </Link>
            </div>

            <form className="d-flex gap-2 mb-3" onSubmit={handleSearchSubmit}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search articles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" className="btn btn-outline-secondary">
                    Search
                </button>
            </form>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {loading ? (
                <p>Loading articles...</p>
            ) : articles.length === 0 ? (
                <p className="text-muted">No articles found.</p>
            ) : (
                <div className="list-group mb-3">
                    {articles.map((article) => (
                        <div key={article.id} className="list-group-item d-flex justify-content-between align-items-start gap-3">
                            <div>
                                <h5 className="mb-1">
                                    <Link to={`/articles/${article.id}`} className="text-decoration-none">
                                        {article.title || `Article #${article.id}`}
                                    </Link>
                                </h5>
                                {article.text && (
                                    <p className="mb-0 text-muted text-truncate" style={{ maxWidth: "560px" }}>
                                        {article.text}
                                    </p>
                                )}
                            </div>
                            <Link to={`/articles/${article.id}/edit`} className="btn btn-outline-primary btn-sm flex-shrink-0">
                                Edit
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            <div className="d-flex justify-content-between align-items-center">
                <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    disabled={page <= 1 || loading}
                    onClick={() => setPage((p) => p - 1)}
                >
                    Previous
                </button>
                <span className="text-muted">Page {page}</span>
                <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    disabled={articles.length < limit || loading}
                    onClick={() => setPage((p) => p + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    );
}
