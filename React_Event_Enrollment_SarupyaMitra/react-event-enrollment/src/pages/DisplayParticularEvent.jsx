
import { useParams } from "react-router-dom";
import { useState } from "react";

export default function DisplayParticularEvent({ events, setEvents, registrations, setRegistrations }) {
    const { id } = useParams();

    const event = events.find((event) => event.id == id);

    const [showForm, setShowForm] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    if (!event) {
        return <h2>Event not found!</h2>;
    }

    const handleRegister = () => {
        if (event.seats <= 0) {
            setError("Sorry, no seats are available for this event.");
            return;
        }

        setShowForm(true);
        setError("");
        setMessage("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        // Validate full name
        if (!fullName.trim()) {
            setError("Full name is required.");
            return;
        }

        // Validate email
        const trimmedEmail = email.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!trimmedEmail) {
            setError("Email address is required.");
            return;
        }

        if (!emailRegex.test(trimmedEmail)) {
            setError("Please enter a valid email address.");
            return;
        }

        // Preventing duplicate registration for the same event
        const alreadyRegistered = registrations.some(
            (registration) =>
                registration.eventId == id &&
                registration.email === trimmedEmail
        );

        if (alreadyRegistered) {
            setError("This email is already registered for this event.");
            return;
        }

        // Check available seats again
        if (event.seats <= 0) {
            setError("Sorry, this event is fully booked.");
            return;
        }

        // Save registration
        const newRegistration = {
            eventId: id,
            event_title : event.event_title,
            fullName: fullName.trim(),
            email: trimmedEmail
        };

        setRegistrations((prev) => [...prev, newRegistration]);

        // Immediately decreasing available seats
        setEvents((prevEvents) =>
            prevEvents.map((item) =>
                item.id == id
                    ? { ...item, seats: item.seats - 1 }
                    : item
            )
        );

        setMessage("Registration successful! You are registered for this event.");

        // Clear form
        setFullName("");
        setEmail("");
        setShowForm(false);
    };

    return (
        <div>
            <h2>Event Details</h2>

            <p>Title: {event.event_title}</p>
            <p>Category: {event.category}</p>
            <p>Date: {event.date}</p>
            <p>Time: {event.time}</p>
            <p>Available Seats: {event.seats}</p>

            <hr />

            <button onClick={handleRegister} disabled={event.seats <= 0}>
                {event.seats > 0 ? "Register" : "Fully Booked"}
            </button>

            {showForm && (
                <div>
                    <h3>Register for this event</h3>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />

                        <br /><br />

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <br /><br />

                        <button type="submit">Submit</button>

                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            )}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {message && <p style={{ color: "green" }}>{message}</p>}
        </div>
    );
}
