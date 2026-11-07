import React from "react";
import "./footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <h3>TripStack</h3>
            <p>Your world organised.</p>

            <div className="footer-links">
                <a href="/">Dashboard</a>
                <a href="/trips">Trips</a>
                <a href="/boards">Boards</a>
            </div>

            <small>© 2026 TripStack. All rights reserved.</small>
        </footer>
    );
}