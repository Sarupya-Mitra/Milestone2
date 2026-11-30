
import { Link } from "react-router-dom";
import "../Events.css";
import { useState } from "react";

export default function DisplayAllEvents({ events }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredEvents = events.filter((event) => {
        const matchesSearch = event.event_title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            event.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="events-container">

            <h3>All Events:</h3>

            <div className="filter-container">

                <input
                    type="text"
                    placeholder="Search by Title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-bar"
                />

                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="category-filter"
                >
                    <option value="All">All</option>
                    <option value="Technology">Technology</option>
                    <option value="Arts">Arts</option>
                    <option value="Life Skills">Life Skills</option>
                </select>

            </div>

            {filteredEvents.length > 0 ? (
                filteredEvents.map((event) => (
                    <Link key={event.id} to={`/events/${event.id}`} className="event-card">
                        <div className="event-title">
                            {event.event_title}
                        </div>

                        <div className="event-details">
                            <div><span>Category:</span> {event.category}</div>
                            <div><span>Date:</span> {event.date}</div>
                            <div><span>Time:</span> {event.time}</div>
                            <div><span>Available Seats:</span> {event.seats}</div>
                        </div>
                    </Link>
                ))
            ) : (
                <p className="no-events">No events found!</p>
            )}

        </div>
    );
}
