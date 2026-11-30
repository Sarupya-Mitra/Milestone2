import "../Registrations.css"
export default function DisplayAllRegistrations({registrations,setRegistrations,events,setEvents}){

     const handleCancel = (reg) => {
        const confirmCancel = window.confirm(
            `Are you sure you want to cancel ${reg.fullName}'s registration for ${reg.event_title}?`
        )

        if (!confirmCancel) return;

        // Remove the selected registration
        setRegistrations((prev) =>
            prev.filter((item) => item !== reg)
        )

        // Restore one available seat for the event
        setEvents((prevEvents) =>
            prevEvents.map((event) =>
                event.id == reg.eventId
                    ? { ...event, seats: event.seats + 1 }
                    : event
            )
        )
    }
    return(
        <div>
            <h2>All Registrations:</h2>
            {registrations.length ==0 ? <p>No Registrations Completed Yet</p> : (
            registrations.map((reg)=>
            <div key={`${reg.eventId}-${reg.email}`} className="registration-card">
                <div className="registration-details">
                    <div><span>Event Id:</span> {reg.eventId}</div>
                    <div><span>Event Name:</span> {reg.event_title}</div>
                    <div><span>Attendee's Name:</span> {reg.fullName}</div>
                    <div><span>Attendee's email:</span> {reg.email}</div>
                </div>
            <button className="cancel-button" onClick={() => handleCancel(reg)}>
            Cancel Registration
            </button>
            </div>))}

        </div>
    )
}