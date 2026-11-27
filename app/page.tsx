"use client";

import { useEffect, useState, type FormEvent } from "react";

export default function WeddingWebsite() {
  const events = [
    {
      title: "Gurdwara Ceremony",
      date: "Saturday, 3 July 2027",
      venue: "Sri Guru Singh Sabha",
      location: "Southall, London",
    },
    {
      title: "Reception",
      date: "Sunday, 4 July 2027",
      venue: "Hilton London Syon Park",
      location: "Brentford, London",
    },
  ];

  const weddingDate = new Date("2027-07-03T00:00:00");

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [rsvpMessage, setRsvpMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = Math.max(0, weddingDate.getTime() - now);

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  async function handleRSVP(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const body = new URLSearchParams();

    formData.forEach((value, key) => {
      body.append(key, String(value));
    });

    setIsSubmitting(true);
    setRsvpMessage("");

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbz-ITPu-3QgG1chm4yhGSRV7ZYwRS2L6h10CAyPRGQABZF2SOQY6-Iof9wIDbNy7Y3kZg/exec",
        {
          method: "POST",
          mode: "no-cors",
          body: body,
        }
      );

      setRsvpMessage(
        "Thank you! Your RSVP has been submitted. We look forward to celebrating with you."
      );

      form.reset();
    } catch (error) {
      console.error("RSVP submission error:", error);

      setRsvpMessage(
        "Sorry, something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f4ee] text-[#0d2240] font-serif">

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-[#d9c7a2]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-wide">R & K</h1>
            <p className="text-sm tracking-[0.3em] uppercase text-[#b58b3d]">
              Wedding Weekend
            </p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wider">
            <a href="#home" className="hover:text-[#b58b3d]">Home</a>
            <a href="#events" className="hover:text-[#b58b3d]">Events</a>
            <a href="#hotels" className="hover:text-[#b58b3d]">Hotels</a>
            <a href="#parking" className="hover:text-[#b58b3d]">Parking</a>
            <a href="#rsvp" className="hover:text-[#b58b3d]">RSVP</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center"
      >
        <div>
          <p className="uppercase tracking-[0.3em] text-[#b58b3d] text-sm mb-4">
            Together with their families
          </p>

          <h2 className="text-6xl md:text-7xl font-light mb-6 leading-tight">
            Ryan & Kiren
          </h2>

          <p className="text-xl mb-8 text-[#42526b]">
            Invite you to celebrate their wedding weekend in London.
          </p>

          {/* LIVE COUNTDOWN */}
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-[#e8dcc4] mb-8">
            <div className="grid grid-cols-4 text-center gap-4">
              <div>
                <p className="text-4xl font-semibold">{timeLeft.days}</p>
                <p className="uppercase text-xs tracking-widest mt-2">Days</p>
              </div>

              <div>
                <p className="text-4xl font-semibold">{timeLeft.hours}</p>
                <p className="uppercase text-xs tracking-widest mt-2">Hours</p>
              </div>

              <div>
                <p className="text-4xl font-semibold">{timeLeft.minutes}</p>
                <p className="uppercase text-xs tracking-widest mt-2">Minutes</p>
              </div>

              <div>
                <p className="text-4xl font-semibold">{timeLeft.seconds}</p>
                <p className="uppercase text-xs tracking-widest mt-2">Seconds</p>
              </div>
            </div>
          </div>

          <a
            href="#rsvp"
            className="inline-block bg-[#0d2240] text-white px-10 py-4 rounded-2xl text-lg hover:opacity-90 transition"
          >
            RSVP Now
          </a>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop"
            alt="Wedding"
            className="rounded-[40px] shadow-2xl object-cover h-[700px] w-full"
          />
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-[#b58b3d] text-sm mb-3">
            Wedding Weekend
          </p>

          <h3 className="text-5xl font-light">Events</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event) => (
            <div
              key={event.title}
              className="bg-white rounded-[32px] shadow-xl p-8 border border-[#eadfca]"
            >
              <h4 className="text-3xl mb-4">{event.title}</h4>
              <p className="text-lg mb-2">{event.date}</p>
              <p className="text-xl font-semibold mb-1">{event.venue}</p>
              <p className="text-[#5d6b80]">{event.location}</p>

              <button className="mt-6 border border-[#b58b3d] text-[#b58b3d] px-6 py-3 rounded-xl hover:bg-[#b58b3d] hover:text-white transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* HOTELS */}
      <section id="hotels" className="bg-white py-20 mt-12">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop"
              alt="Hotel"
              className="rounded-[40px] shadow-2xl"
            />
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-[#b58b3d] text-sm mb-3">
              Accommodation
            </p>

            <h3 className="text-5xl font-light mb-8">Hotels & Stay</h3>

            <div className="space-y-6 text-lg text-[#42526b]">
              <div className="bg-[#f8f4ee] rounded-2xl p-6">
                <h4 className="text-2xl text-[#0d2240] mb-2">
                  Hilton London Syon Park
                </h4>
                <p>Recommended wedding hotel with reserved guest rooms.</p>
              </div>

              <div className="bg-[#f8f4ee] rounded-2xl p-6">
                <h4 className="text-2xl text-[#0d2240] mb-2">
                  Travelodge Southall
                </h4>
                <p>Budget-friendly option close to the Gurdwara.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARKING */}
      <section id="parking" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-[#b58b3d] text-sm mb-3">
            Parking & Travel
          </p>

          <h3 className="text-5xl font-light">Getting There</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h4 className="text-2xl mb-4">Parking</h4>
            <p className="text-[#5d6b80]">
              Complimentary parking available at both venues.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h4 className="text-2xl mb-4">Nearest Station</h4>
            <p className="text-[#5d6b80]">
              Southall Station is closest to the ceremony venue.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h4 className="text-2xl mb-4">Airport</h4>
            <p className="text-[#5d6b80]">
              Heathrow Airport is approximately 20 minutes away.
            </p>
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section id="rsvp" className="bg-[#0d2240] text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.3em] text-[#d4af63] text-sm mb-3">
            RSVP
          </p>

          <h3 className="text-5xl font-light mb-6">
            We Can’t Wait To Celebrate With You
          </h3>

          <p className="text-lg text-[#d2d8e0] mb-12">
            Kindly RSVP before 1st May 2026.
          </p>

          <form
            onSubmit={handleRSVP}
            className="grid md:grid-cols-2 gap-6 text-left"
          >
            <input
              name="fullName"
              type="text"
              placeholder="Full Name"
              required
              className="bg-white text-black rounded-xl px-5 py-4"
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              required
              className="bg-white text-black rounded-xl px-5 py-4"
            />

            <select
              name="ceremony"
              required
              className="bg-white text-black rounded-xl px-5 py-4"
            >
              <option value="">Attending Ceremony?</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <select
              name="reception"
              required
              className="bg-white text-black rounded-xl px-5 py-4"
            >
              <option value="">Attending Reception?</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <input
              name="dietary"
              type="text"
              placeholder="Dietary Requirements"
              className="bg-white text-black rounded-xl px-5 py-4 md:col-span-2"
            />

            <textarea
              name="message"
              placeholder="Message to the couple"
              className="bg-white text-black rounded-xl px-5 py-4 md:col-span-2 min-h-[140px]"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="md:col-span-2 bg-[#d4af63] text-[#0d2240] text-lg py-4 rounded-2xl font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit RSVP"}
            </button>

            {rsvpMessage && (
              <p className="md:col-span-2 text-center text-white">
                {rsvpMessage}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center bg-[#f2ebde] text-[#5d6b80]">
        <p className="text-lg">Ryan & Kiren • July 2027 • London</p>
      </footer>

    </div>
  );
}
