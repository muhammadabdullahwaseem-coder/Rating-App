import React, { useState, useEffect } from "react";
import "../index.css";

const Rating = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        // Open the popup automatically when the component mounts
        setIsOpen(true);
    }, []);

    const handleRating = (rate) => {
        setRating(rate);
    };

    const handleSubmit = () => {
        if (rating > 0) {
            setSubmitted(true);
        }
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    const getLabel = () => {
        const value = hover || rating;
        switch (value) {
            case 1:
                return "Poor";
            case 2:
                return "Fair";
            case 3:
                return "Good";
            case 4:
                return "Very Good";
            case 5:
                return "Excellent";
            default:
                return "Rate our App";
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                {!submitted ? (
                    <>
                        <h2>Rate Your Experience</h2>
                        <div className="stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                    key={star}
                                    className={`star ${star <= (hover || rating) ? "active" : ""}`}
                                    onClick={() => handleRating(star)}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                >
                                    ★
                                </span>
                            ))}
                        </div>
                        <p className="feedback">{getLabel()}</p>
                        <button
                            className="submit-button"
                            onClick={handleSubmit}
                            disabled={rating === 0}
                        >
                            Submit
                        </button>
                    </>
                ) : (
                    <>
                        <h2>Thank You!</h2>
                        <p className="feedback">Thanks for your review!</p>
                        <button className="close-button" onClick={handleClose}>
                            Close
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default Rating;
