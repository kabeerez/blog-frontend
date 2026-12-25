import { useState } from "react";
import { HTTPError } from "ky";
import api from "../lib/ky";

export default function CreateArticle() {
    const [formData, setFormData] = useState({
        title: "",
        text: "",
    });
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);
        setIsSubmitting(true);

        try {
            await api.post("/article/", { json: formData, headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`} }).json();
            setSuccess(true);
            setFormData({ title: "", text: "" });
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
            <h2 className="mb-3">Create Article</h2>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success" role="alert">
                    Article created successfully.
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">
                        Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        className="form-control"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter article title"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="text" className="form-label">
                        Content
                    </label>
                    <textarea
                        id="text"
                        name="text"
                        className="form-control"
                        rows="8"
                        value={formData.text}
                        onChange={handleChange}
                        placeholder="Write your article..."
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? "Publishing..." : "Publish Article"}
                </button>
            </form>
        </div>
    );
}
