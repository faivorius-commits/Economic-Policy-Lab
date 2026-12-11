
import { useState } from "react";

type Event = {
  title: string;
  year: string;
  date: string;
  location: string;
  description: string;
  cover: string;
  documents: string[];
};

const events: Event[] = [
  {
    title: "Capital Market Summit & Expo (CMSE) 2025",
    year: "2025",
    date: "17–18 October 2025",
    location: "Indonesia Stock Exchange (IDX) Building, Jakarta, Indonesia",
    description:
      "Economic Policy Lab (EPL) members attended the Capital Market Summit & Expo (CMSE), jointly organized by the Indonesia Stock Exchange (IDX), the Indonesian Clearing and Guarantee Corporation (KPEI), and the Indonesian Central Securities Depository (KSEI), with support from the Financial Services Authority (OJK). During the event, members gained insights into improving capital market investment accessibility for various segments of society. They also engaged in discussions with representatives from securities companies and exchange members through their exhibition booths.",
    cover: "/images/events/event1-doc1.jpg",
    documents: [
      "/images/events/event1-doc1.jpg",
      "/images/events/event1-doc2.jpg",
      "/images/events/event1-doc3.jpg",
      "/images/events/event1-doc4.jpg",
      "/images/events/event1-doc5.jpg",
    ],
  },
  {
    title: "Indonesia Accounting Fair (IAF) – Case Study Workshop",
    year: "2026",
    date: "October 25, 2026",
    location: "Cilandak, South Jakarta, Indonesia",
    description:
      "Economic Policy Lab (EPL) was invited to participate in a workshop as part of the Indonesia Accounting Fair (IAF), organized by students of the Accounting Department, Faculty of Economics and Business, Universitas Indonesia. During the session, EPL members had the opportunity to present their case study solutions and share ideas on personal financial management strategies tailored to young people.",
    cover: "/images/events/event2-doc1.jpg",
    documents: [
      "/images/events/event2-doc1.jpg",
      "/images/events/event2-doc2.jpg",
      "/images/events/event2-doc3.jpg",
      "/images/events/event2-doc4.jpg",
      "/images/events/event2-doc5.jpg",
      "/images/events/event2-doc6.jpg",
      "/images/events/event2-doc7.jpg",
    ],
  },
];

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  return (
    <main className="events-page">
      {!selectedEvent ? (
        <>
          <section className="events-heading">
            <span className="events-eyebrow">ECONOMIC POLICY LAB</span>
            <h1>Events</h1>
            <p>
              Explore our events, visits, discussions, and activities
              through moments of learning and collaboration.
            </p>
          </section>

          <section className="events-list">
            {events.map((event) => (
              <button
                className="event-card"
                key={event.title}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="event-cover">
                  <img src={event.cover} alt={event.title} />
                  <span className="event-year">{event.year}</span>
                </div>

                <div className="event-meta">
                  <h3 className="event-title">{event.title}</h3>
                  <span>{event.date}</span>
                  <span>{event.location}</span>
                </div>
              </button>
            ))}
          </section>
        </>
      ) : (
        <section className="event-detail">
          <button
            className="event-back"
            onClick={() => setSelectedEvent(null)}
          >
            ← Back to Events
          </button>

          <span className="events-eyebrow">
            {selectedEvent.year} · EVENT DOCUMENTATION
          </span>

          <h1>{selectedEvent.title}</h1>

          <div className="event-information">
            <span>{selectedEvent.date}</span>
            <span>{selectedEvent.location}</span>
          </div>

          <p className="event-description">
            {selectedEvent.description}
          </p>

          <div className="event-gallery">
            {selectedEvent.documents.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Event documentation ${index + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
