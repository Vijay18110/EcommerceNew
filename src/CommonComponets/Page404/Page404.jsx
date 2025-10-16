import React from "react";
import { useEffect } from "react";
import { BiHomeHeart } from "react-icons/bi";
import { BsArrowLeft } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";
import Loader from "../Loader";


// Bootstrap-only 404 page, modern design with dark theme

export default function NotFoundPage() {
    const navigate = useNavigate()
    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light text-dark text-center p-3">
            <div className="container" style={{ maxWidth: "600px" }}>
                <h1 className="display-1 fw-bold text-primary">404</h1>
                <p className="lead mt-3">Oops! The page you’re looking for could not be found.</p>
                <p className="text-muted mb-4">
                    It may have been moved, renamed, or never existed.
                </p>

                <div className="d-flex flex-wrap justify-content-center gap-3">
                    <Link to="/dashboard" className="btn btn-primary d-flex align-items-center gap-2">
                        <BiHomeHeart className="text-light" size={18} /> Go Home
                    </Link>
                    <button onClick={() => navigate(-1)} className="btn btn-outline-secondary d-flex align-items-center gap-2">
                        <BsArrowLeft className=" " size={18} /> Go Back
                    </button>
                </div>
                <form
                    className="mt-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        const q = new FormData(e.currentTarget).get("q");
                        if (q) window.location.href = `/search?q=${encodeURIComponent(q.toString())}`;
                    }}
                >
                </form>
            </div>
        </div>
    );
}
