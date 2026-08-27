import { useState } from "react";
import "./App.css";

/* =========================
   FRIEND ROW
========================= */

function FriendRow({ name, location, onCall }) {
  return (
    <div className="friend-row">
      <div className="friend-avatar">
        {name.charAt(0).toUpperCase()}
      </div>

      <div className="friend-info">
        <strong>{name}</strong>
        <span>📍 {location || "Location not shared"}</span>
      </div>

      <button className="mini-call" onClick={onCall}>
        📞
      </button>
    </div>
  );
}


/* =========================
   NAVBAR
========================= */

function Navbar({ setPage }) {
  return (
    <nav className="navbar">

      <button
        className="brand"
        onClick={() => setPage("home")}
      >
        <span className="brand-icon">✈</span>
        TourSync
      </button>

      <div className="nav-links">
        <button onClick={() => setPage("home")}>
          Home
        </button>

        <button onClick={() => setPage("planner")}>
          Planner
        </button>

        <button onClick={() => setPage("friends")}>
          Friends
        </button>

        <button onClick={() => setPage("sos")}>
          Safety
        </button>
      </div>

      <button
        className="nav-profile"
        onClick={() => setPage("profile")}
      >
        👤
      </button>

    </nav>
  );
}


/* =========================
   HOME
========================= */

function Home({ setPage }) {

  const destinations = [
    {
      id: "chennai",
      name: "Chennai",
      category: "BEACHES • FOOD • CULTURE",
      image:
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "munnar",
      name: "Munnar",
      category: "HILLS • TEA • NATURE",
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "madurai",
      name: "Madurai",
      category: "TEMPLES • HERITAGE • FOOD",
      image:
        "https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "alleppey",
      name: "Alleppey",
      category: "BACKWATERS • BOATS • RELAX",
      image:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80"
    }
  ];

  return (
    <>
      <Navbar setPage={setPage} />

      {/* HERO */}

      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <div className="eyebrow">
            🌍 TRAVEL TOGETHER
          </div>

          <h1>
            Explore the world.
            <br />
            <span>Stay connected.</span>
          </h1>

          <p>
            Plan amazing trips, connect with your friends,
            share live locations and travel safely together.
          </p>

          <div className="hero-actions">

            <button
              className="primary-btn"
              onClick={() => setPage("planner")}
            >
              Plan a Trip
              <span>→</span>
            </button>

            <button
              className="glass-btn"
              onClick={() => setPage("friends")}
            >
              👥 Travel With Friends
            </button>

          </div>

        </div>

      </section>


      {/* QUICK ACTIONS */}

      <section className="section">

        <div className="section-heading">

          <span>EXPLORE</span>

          <h2>
            Everything for your journey
          </h2>

          <p>
            One app for planning, exploring and staying connected.
          </p>

        </div>


        <div className="feature-grid">

          <FeatureCard
            icon="🗺️"
            title="Smart Planner"
            text="Create an itinerary based on your destination, days and budget."
            button="Plan Trip"
            onClick={() => setPage("planner")}
          />

          <FeatureCard
            icon="🏨"
            title="Hotels"
            text="Discover comfortable stays suitable for your group and budget."
            button="Find Hotels"
            onClick={() => setPage("hotels")}
          />

          <FeatureCard
            icon="🚌"
            title="Transport"
            text="Explore buses, trains, taxis and local transport options."
            button="Explore"
            onClick={() => setPage("transport")}
          />

          <FeatureCard
            icon="🤖"
            title="AI Assistant"
            text="Get quick travel suggestions for food, places and activities."
            button="Ask AI"
            onClick={() => setPage("assistant")}
          />

        </div>

      </section>


      {/* DESTINATIONS */}

      <section className="section destinations-section">

        <div className="section-heading">

          <span>POPULAR DESTINATIONS</span>

          <h2>
            Where will you go next?
          </h2>

          <p>
            Tap a destination to explore more places.
          </p>

        </div>


        <div className="destination-grid">

          {destinations.map((destination) => (

            <button
              className="destination-card"
              key={destination.id}
              onClick={() =>
                setPage(destination.id)
              }
            >

              <img
                src={destination.image}
                alt={destination.name}
              />

              <div className="destination-gradient"></div>

              <div className="destination-content">

                <span>
                  {destination.category}
                </span>

                <h3>
                  {destination.name}
                </h3>

                <div className="explore-link">
                  Explore →
                </div>

              </div>

            </button>

          ))}

        </div>

      </section>


      {/* FRIEND BANNER */}

      <section className="friends-banner">

        <div className="friends-banner-content">

          <span>
            👥 GROUP TRAVEL
          </span>

          <h2>
            Your friends.
            <br />
            Your journey.
          </h2>

          <p>
            Create a private room, share your live location
            and stay connected throughout your trip.
          </p>

          <button
            className="primary-btn"
            onClick={() => setPage("friends")}
          >
            Create Travel Room →
          </button>

        </div>


        <div className="phone-preview">

          <div className="phone-top">
            <span>TourSync</span>
            <span>● LIVE</span>
          </div>

          <div className="preview-map">

            <div className="preview-pin p1">👤</div>
            <div className="preview-pin p2">👤</div>
            <div className="preview-pin p3">👤</div>

          </div>

          <div className="preview-members">

            <span>3 friends connected</span>

            <div>
              <b>👤</b>
              <b>👤</b>
              <b>👤</b>
            </div>

          </div>

        </div>

      </section>


      <Footer setPage={setPage} />

    </>
  );
}


/* =========================
   FEATURE CARD
========================= */

function FeatureCard({
  icon,
  title,
  text,
  button,
  onClick
}) {
  return (
    <div className="feature-card">

      <div className="feature-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{text}</p>

      <button onClick={onClick}>
        {button} →
      </button>

    </div>
  );
}


/* =========================
   PLANNER
========================= */

function Planner({
  destination,
  setDestination,
  days,
  setDays,
  budget,
  setBudget,
  setPage
}) {

  function generateTrip() {

    if (!destination.trim()) {
      alert("Please enter your destination.");
      return;
    }

    if (!days || Number(days) < 1) {
      alert("Please enter valid number of days.");
      return;
    }

    if (!budget || Number(budget) < 1) {
      alert("Please enter your budget.");
      return;
    }

    setPage("itinerary");
  }


  return (
    <div className="app-page">

      <Navbar setPage={setPage} />

      <main className="page-container">

        <button
          className="back-button"
          onClick={() => setPage("home")}
        >
          ← Back
        </button>


        <div className="page-heading">

          <span>✨ SMART TRAVEL</span>

          <h1>
            Plan your perfect trip
          </h1>

          <p>
            Tell us where you want to go and we'll
            build your journey around your budget.
          </p>

        </div>


        <div className="planner-layout">

          <div className="planner-form">

            <label>
              Destination
            </label>

            <div className="input-wrapper">
              <span>📍</span>

              <input
                type="text"
                value={destination}
                placeholder="Where do you want to go?"
                onChange={(e) =>
                  setDestination(e.target.value)
                }
              />
            </div>


            <label>
              Number of Days
            </label>

            <div className="input-wrapper">
              <span>📅</span>

              <input
                type="number"
                min="1"
                value={days}
                placeholder="Example: 3"
                onChange={(e) =>
                  setDays(e.target.value)
                }
              />
            </div>


            <label>
              Total Budget
            </label>

            <div className="input-wrapper">
              <span>₹</span>

              <input
                type="number"
                min="1"
                value={budget}
                placeholder="Example: 10000"
                onChange={(e) =>
                  setBudget(e.target.value)
                }
              />
            </div>


            <button
              className="generate-button"
              onClick={generateTrip}
            >
              ✨ Generate My Itinerary
            </button>

          </div>


          <div className="planner-visual">

            <div className="planner-image">

              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80"
                alt="Travel"
              />

              <div className="visual-card">

                <span>YOUR TRIP</span>

                <strong>
                  {destination || "Your Destination"}
                </strong>

                <small>
                  {days || "0"} days · ₹{budget || "0"}
                </small>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}


/* =========================
   ITINERARY
========================= */

function Itinerary({
  destination,
  days,
  budget,
  setPage
}) {

  const count = Math.min(
    Math.max(Number(days) || 1, 1),
    10
  );

  return (
    <div className="app-page">

      <Navbar setPage={setPage} />

      <main className="page-container">

        <button
          className="back-button"
          onClick={() => setPage("planner")}
        >
          ← Edit Trip
        </button>


        <div className="page-heading">

          <span>YOUR JOURNEY</span>

          <h1>{destination}</h1>

          <p>
            {days} days · ₹{Number(budget).toLocaleString("en-IN")}
            {" "}budget
          </p>

        </div>


        <div className="trip-summary">

          <div>
            <span>📍</span>
            <small>DESTINATION</small>
            <strong>{destination}</strong>
          </div>

          <div>
            <span>📅</span>
            <small>DURATION</small>
            <strong>{days} Days</strong>
          </div>

          <div>
            <span>💰</span>
            <small>BUDGET</small>
            <strong>
              ₹{Number(budget).toLocaleString("en-IN")}
            </strong>
          </div>

        </div>


        <h2 className="content-title">
          🗓️ Your Suggested Itinerary
        </h2>


        {Array.from(
          { length: count },
          (_, index) => (

            <div
              className="day-card"
              key={index}
            >

              <div className="day-badge">
                DAY
                <strong>{index + 1}</strong>
              </div>

              <div className="day-content">

                <h3>
                  Explore {destination}
                </h3>

                <div className="activity">
                  🌅
                  <span>
                    Morning sightseeing
                  </span>
                </div>

                <div className="activity">
                  🍴
                  <span>
                    Local food experience
                  </span>
                </div>

                <div className="activity">
                  📍
                  <span>
                    Popular attractions
                  </span>
                </div>

                <div className="activity">
                  🌆
                  <span>
                    Evening relaxation
                  </span>
                </div>

              </div>

            </div>

          )
        )}


        <div className="recommendation-grid">

          <Recommendation
            icon="🏨"
            title="Hotels"
            text="Comfortable stays for your budget."
            onClick={() => setPage("hotels")}
          />

          <Recommendation
            icon="🚌"
            title="Transport"
            text="Find the best way to get around."
            onClick={() => setPage("transport")}
          />

          <Recommendation
            icon="📍"
            title="Local Spots"
            text="Discover places worth visiting."
            onClick={() => setPage("spots")}
          />

        </div>

      </main>

    </div>
  );
}


/* =========================
   RECOMMENDATION
========================= */

function Recommendation({
  icon,
  title,
  text,
  onClick
}) {
  return (
    <button
      className="recommendation"
      onClick={onClick}
    >
      <span>{icon}</span>

      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>

      <b>→</b>
    </button>
  );
}


/* =========================
   FRIENDS
========================= */

function Friends({
  userName,
  setUserName,
  friends,
  setFriends,
  roomCode,
  setRoomCode,
  setPage
}) {

  const [newFriend, setNewFriend] =
    useState("");

  function createRoom() {

    const code =
      "TS" +
      Math.random()
        .toString(36)
        .substring(2, 6)
        .toUpperCase();

    setRoomCode(code);

    setPage("room");
  }


  function addFriend() {

    if (!newFriend.trim()) return;

    setFriends([
      ...friends,
      {
        name: newFriend.trim(),
        location: "Not shared"
      }
    ]);

    setNewFriend("");
  }


  return (
    <div className="app-page">

      <Navbar setPage={setPage} />

      <main className="page-container">

        <button
          className="back-button"
          onClick={() => setPage("home")}
        >
          ← Back
        </button>


        <div className="page-heading">

          <span>👥 GROUP TRAVEL</span>

          <h1>
            Travel with your people
          </h1>

          <p>
            Create a room and connect your travel group.
          </p>

        </div>


        <div className="friends-layout">

          <div className="room-create-card">

            <div className="large-icon">
              ✨
            </div>

            <h2>
              Create a Travel Room
            </h2>

            <p>
              Invite your friends using a simple room code.
            </p>


            <label>
              Your Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) =>
                setUserName(e.target.value)
              }
            />


            <button
              className="generate-button"
              onClick={createRoom}
            >
              Create Room →
            </button>

          </div>


          <div className="room-join-card">

            <div className="large-icon">
              🔗
            </div>

            <h2>
              Add Friends
            </h2>

            <p>
              Add the names of your travel companions.
            </p>


            <div className="friend-add">

              <input
                type="text"
                placeholder="Friend name"
                value={newFriend}
                onChange={(e) =>
                  setNewFriend(e.target.value)
                }
              />

              <button onClick={addFriend}>
                +
              </button>

            </div>


            <div className="friend-list">

              {friends.length === 0 ? (

                <div className="empty-friends">
                  No friends added yet.
                </div>

              ) : (

                friends.map((friend, index) => (

                  <FriendRow
                    key={index}
                    name={friend.name}
                    location={friend.location}
                    onCall={() =>
                      alert(
                        `Calling ${friend.name}...`
                      )
                    }
                  />

                ))

              )}

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}


/* =========================
   ROOM
========================= */

function Room({
  roomCode,
  setPage,
  setRoomCode
}) {

  const [joinCode, setJoinCode] =
    useState("");


  function joinRoom() {

    if (!joinCode.trim()) {
      alert("Enter a room code.");
      return;
    }

    setRoomCode(
      joinCode.trim().toUpperCase()
    );

    setPage("dashboard");
  }


  function copyRoomCode() {

    navigator.clipboard
      .writeText(roomCode)
      .then(() =>
        alert("Room code copied!")
      )
      .catch(() =>
        alert(`Room Code: ${roomCode}`)
      );
  }


  return (
    <div className="app-page">

      <Navbar setPage={setPage} />

      <main className="page-container">

        <div className="room-code-page">

          <div className="success-circle">
            ✓
          </div>

          <span>ROOM CREATED</span>

          <h1>
            Share this code
          </h1>

          <p>
            Your friends can use this code to join your trip.
          </p>


          <div className="room-code">

            <small>
              ROOM CODE
            </small>

            <strong>
              {roomCode}
            </strong>

            <button
              onClick={copyRoomCode}
            >
              📋 Copy
            </button>

          </div>


          <button
            className="generate-button"
            onClick={() =>
              setPage("dashboard")
            }
          >
            Enter Group Dashboard →
          </button>


          <div className="join-divider">
            OR
          </div>


          <div className="join-box">

            <input
              type="text"
              placeholder="Enter friend's room code"
              value={joinCode}
              onChange={(e) =>
                setJoinCode(
                  e.target.value.toUpperCase()
                )
              }
            />

            <button onClick={joinRoom}>
              Join Room
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}


/* =========================
   DASHBOARD
========================= */

function Dashboard({
  userName,
  friends,
  roomCode,
  setPage
}) {

  const [locationEnabled, setLocationEnabled] =
    useState(false);

  const [myLocation, setMyLocation] =
    useState(null);


  function shareLocation() {

    if (!navigator.geolocation) {

      alert(
        "Geolocation is not supported by your browser."
      );

      return;
    }


    navigator.geolocation.getCurrentPosition(

      (position) => {

        setLocationEnabled(true);

        setMyLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });

      },

      () => {

        alert(
          "Please allow location permission in your browser."
        );

      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 5000
      }
    );
  }


  function callFriend(name) {

    alert(
      `Starting call with ${name}...`
    );

  }


  return (
    <div className="dashboard-page">

      <Navbar setPage={setPage} />


      <main className="dashboard-container">

        <div className="dashboard-header">

          <div>

            <span>
              TRAVEL ROOM
            </span>

            <h1>
              {roomCode}
            </h1>

            <p>
              Your group is connected.
            </p>

          </div>


          <button
            className="call-button"
            onClick={() =>
              alert("Group call started...")
            }
          >
            📞 Group Call
          </button>

        </div>


        <div className="dashboard-grid">


          {/* MEMBERS */}

          <section className="dashboard-card">

            <div className="card-heading">

              <div>
                <h2>
                  👥 Your Group
                </h2>

                <p>
                  {friends.length + 1} members
                </p>
              </div>

              <span className="live-label">
                ● LIVE
              </span>

            </div>


            <FriendRow
              name={userName || "You"}
              location={
                locationEnabled
                  ? "Location shared"
                  : "Location off"
              }
              onCall={() =>
                alert("This is you.")
              }
            />


            {friends.map(
              (friend, index) => (

                <FriendRow
                  key={index}
                  name={friend.name}
                  location={friend.location}
                  onCall={() =>
                    callFriend(friend.name)
                  }
                />

              )
            )}


            <button
              className="invite-button"
              onClick={() =>
                setPage("friends")
              }
            >
              + Invite Friend
            </button>

          </section>


          {/* LOCATION */}

          <section className="dashboard-card location-card">

            <div className="card-heading">

              <div>
                <h2>
                  📍 Live Location
                </h2>

                <p>
                  Share your location with your group.
                </p>
              </div>

              <span
                className={
                  locationEnabled
                    ? "live-label"
                    : "off-label"
                }
              >
                {locationEnabled
                  ? "● SHARING"
                  : "○ OFF"}
              </span>

            </div>


            <div className="map">

              <div className="map-line line-1"></div>
              <div className="map-line line-2"></div>
              <div className="map-line line-3"></div>


              <div className="map-marker marker-1">
                📍
              </div>

              <div className="map-marker marker-2">
                👤
              </div>

              <div className="map-marker marker-3">
                👤
              </div>

              <div className="map-center">
                {locationEnabled ? "You" : "Group Map"}
              </div>

            </div>


            {myLocation && (

              <div className="coordinates">

                <span>
                  Latitude
                </span>

                <strong>
                  {myLocation.lat.toFixed(5)}
                </strong>

                <span>
                  Longitude
                </span>

                <strong>
                  {myLocation.lng.toFixed(5)}
                </strong>

              </div>

            )}


            <button
              className="location-button"
              onClick={shareLocation}
            >
              📍
              {locationEnabled
                ? " Location Sharing Enabled"
                : " Share My Location"}
            </button>

          </section>


          {/* TRIP */}

          <section className="dashboard-card">

            <div className="card-icon-large">
              🗺️
            </div>

            <h2>
              Trip Plan
            </h2>

            <p>
              View and edit your group's itinerary.
            </p>

            <button
              className="outline-button"
              onClick={() => setPage("planner")}
            >
              View Trip Plan →
            </button>

          </section>


          {/* SAFETY */}

          <section className="dashboard-card safety-card">

            <div className="card-icon-large">
              🛡️
            </div>

            <h2>
              Travel Safety
            </h2>

            <p>
              Quickly access your emergency options.
            </p>

            <button
              className="sos-button-small"
              onClick={() => setPage("sos")}
            >
              🚨 SOS
            </button>

          </section>

        </div>

      </main>

    </div>
  );
}


/* =========================
   DESTINATION
========================= */

function DestinationPage({
  name,
  image,
  setPage
}) {

  const places = [
    {
      title: `${name} Main Attraction`,
      type: "MUST VISIT",
      image
    },
    {
      title: "Beautiful Local Spot",
      type: "POPULAR",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Nature & Relaxation",
      type: "NATURE",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Local Food Experience",
      type: "FOOD",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Cultural Experience",
      type: "CULTURE",
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Evening View",
      type: "EXPERIENCE",
      image:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=80"
    }
  ];


  return (
    <div className="app-page">

      <Navbar setPage={setPage} />

      <main className="page-container">

        <button
          className="back-button"
          onClick={() => setPage("home")}
        >
          ← Back
        </button>


        <div className="destination-title">

          <span>
            EXPLORE {name.toUpperCase()}
          </span>

          <h1>
            Discover {name}
          </h1>

          <p>
            Places, food, culture and experiences
            waiting for you.
          </p>

        </div>


        <div className="place-gallery">

          {places.map((place, index) => (

            <div
              className={
                index === 0
                  ? "place-card featured-place"
                  : "place-card"
              }
              key={index}
            >

              <img
                src={place.image}
                alt={place.title}
              />

              <div className="place-overlay">

                <span>
                  {place.type}
                </span>

                <h3>
                  {place.title}
                </h3>

                <button
                  onClick={() =>
                    alert(
                      `${place.title} selected`
                    )
                  }
                >
                  Explore →
                </button>

              </div>

            </div>

          ))}

        </div>

      </main>

    </div>
  );
}


/* =========================
   SIMPLE SERVICE PAGE
========================= */

function ServicePage({
  title,
  icon,
  description,
  image,
  setPage
}) {

  const items = [
    "Best rated option",
    "Comfortable and convenient",
    "Suitable for your budget",
    "Popular with travellers"
  ];


  return (
    <div className="app-page">

      <Navbar setPage={setPage} />

      <main className="page-container">

        <button
          className="back-button"
          onClick={() => setPage("home")}
        >
          ← Back
        </button>


        <div className="service-hero">

          <img
            src={image}
            alt={title}
          />

          <div>

            <span>
              TOURSYNC
            </span>

            <h1>
              {icon} {title}
            </h1>

            <p>
              {description}
            </p>

          </div>

        </div>


        <div className="service-list">

          {items.map(
            (item, index) => (

              <div
                className="service-item"
                key={index}
              >

                <div className="service-thumb">
                  {icon}
                </div>

                <div>
                  <h3>{item}</h3>
                  <p>
                    Recommended based on
                    destination and budget.
                  </p>
                </div>

                <button
                  onClick={() =>
                    alert(`${item} selected`)
                  }
                >
                  View →
                </button>

              </div>

            )
          )}

        </div>

      </main>

    </div>
  );
}


/* =========================
   AI ASSISTANT
========================= */

function Assistant({ setPage }) {

  const [question, setQuestion] =
    useState("");

  const [messages, setMessages] =
    useState([
      {
        from: "ai",
        text:
          "Hi! I'm your TourSync travel assistant. Ask me about places, food, hotels or transport."
      }
    ]);


  function askQuestion() {

    if (!question.trim()) return;

    setMessages([
      ...messages,

      {
        from: "user",
        text: question
      },

      {
        from: "ai",
        text:
          "Great question! Once your travel destination is selected, I can help you plan places, food, hotels and activities around your budget."
      }
    ]);

    setQuestion("");
  }


  return (
    <div className="app-page">

      <Navbar setPage={setPage} />

      <main className="page-container assistant-page">

        <button
          className="back-button"
          onClick={() => setPage("home")}
        >
          ← Back
        </button>


        <div className="assistant-container">

          <div className="assistant-header">

            <div className="ai-avatar">
              🤖
            </div>

            <div>
              <h1>
                TourSync AI
              </h1>

              <span>
                ● Online
              </span>
            </div>

          </div>


          <div className="chat-area">

            {messages.map(
              (message, index) => (

                <div
                  key={index}
                  className={
                    message.from === "user"
                      ? "chat-message user-message"
                      : "chat-message ai-message"
                  }
                >
                  {message.text}
                </div>

              )
            )}

          </div>


          <div className="chat-input">

            <input
              type="text"
              placeholder="Ask about your trip..."
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  askQuestion();
                }
              }}
            />

            <button onClick={askQuestion}>
              →
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}


/* =========================
   PROFILE
========================= */

function Profile({
  userName,
  setUserName,
  setPage
}) {

  const [name, setName] =
    useState(userName);


  function saveName() {

    if (!name.trim()) {

      alert("Please enter your name.");

      return;
    }

    setUserName(name.trim());

    setPage("home");
  }


  return (
    <div className="app-page">

      <Navbar setPage={setPage} />

      <main className="profile-page">

        <div className="profile-card">

          <div className="profile-avatar">
            {name
              ? name.charAt(0).toUpperCase()
              : "👤"}
          </div>

          <span>
            YOUR PROFILE
          </span>

          <h1>
            Tell us about you
          </h1>

          <p>
            This name will be visible to your travel group.
          </p>


          <label>
            Your Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />


          <button
            className="generate-button"
            onClick={saveName}
          >
            Save Profile →
          </button>

        </div>

      </main>

    </div>
  );
}


/* =========================
   SOS
========================= */

function SOS({ setPage }) {

  const [confirmed, setConfirmed] =
    useState(false);

  function activateSOS() {

    if (!navigator.geolocation) {

      alert(
        "Location is not supported by this browser."
      );

      return;
    }


    navigator.geolocation.getCurrentPosition(

      (position) => {

        setConfirmed(true);

        console.log({
          latitude:
            position.coords.latitude,

          longitude:
            position.coords.longitude,

          time: new Date().toISOString()
        });

      },

      () => {

        alert(
          "Please allow location access so your emergency location can be obtained."
        );

      }
    );
  }


  return (
    <div className="sos-page">

      <button
        className="back-button sos-back"
        onClick={() => setPage("home")}
      >
        ← Home
      </button>


      <div className="sos-content">

        <span>
          TRAVEL SAFETY
        </span>

        <h1>
          Stay safe wherever you go.
        </h1>

        <p>
          Use SOS to quickly prepare an emergency alert
          with your current location.
        </p>


        <button
          className="sos-main"
          onClick={activateSOS}
        >
          <span>🚨</span>
          <strong>SOS</strong>
          <small>
            Tap to activate
          </small>
        </button>


        {confirmed && (

          <div className="sos-confirmed">

            <strong>
              ✓ SOS Ready
            </strong>

            <p>
              Your current location has been obtained.
              Connect your emergency contacts in the backend
              to send notifications.
            </p>

          </div>

        )}


        <div className="safety-options">

          <div>
            <span>📍</span>
            <strong>
              Live Location
            </strong>
            <p>
              Share your current location with your group.
            </p>
          </div>

          <div>
            <span>📞</span>
            <strong>
              Emergency Call
            </strong>
            <p>
              Keep important emergency contacts accessible.
            </p>
          </div>

          <div>
            <span>👥</span>
            <strong>
              Trusted Friends
            </strong>
            <p>
              Your travel group can help you stay safe.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}


/* =========================
   FOOTER
========================= */

function Footer({ setPage }) {

  return (
    <footer className="footer">

      <div>

        <button
          className="footer-brand"
          onClick={() => setPage("home")}
        >
          ✈ TourSync
        </button>

        <p>
          Explore together. Stay connected.
        </p>

      </div>

      <div className="footer-links">

        <button onClick={() => setPage("planner")}>
          Planner
        </button>

        <button onClick={() => setPage("friends")}>
          Friends
        </button>

        <button onClick={() => setPage("sos")}>
          Safety
        </button>

      </div>

      <small>
        © 2026 TourSync
      </small>

    </footer>
  );
}


/* =========================
   MAIN APP
========================= */

function App() {

  const [page, setPage] =
    useState("home");

  const [destination, setDestination] =
    useState("");

  const [days, setDays] =
    useState("");

  const [budget, setBudget] =
    useState("");

  const [userName, setUserName] =
    useState("");

  const [friends, setFriends] =
    useState([]);

  const [roomCode, setRoomCode] =
    useState("");


  /* HOME */

  if (page === "home") {

    return (
      <Home
        setPage={setPage}
      />
    );
  }


  /* PLANNER */

  if (page === "planner") {

    return (
      <Planner
        destination={destination}
        setDestination={setDestination}
        days={days}
        setDays={setDays}
        budget={budget}
        setBudget={setBudget}
        setPage={setPage}
      />
    );
  }


  /* ITINERARY */

  if (page === "itinerary") {

    return (
      <Itinerary
        destination={destination}
        days={days}
        budget={budget}
        setPage={setPage}
      />
    );
  }


  /* FRIENDS */

  if (page === "friends") {

    return (
      <Friends
        userName={userName}
        setUserName={setUserName}
        friends={friends}
        setFriends={setFriends}
        roomCode={roomCode}
        setRoomCode={setRoomCode}
        setPage={setPage}
      />
    );
  }


  /* ROOM */

  if (page === "room") {

    return (
      <Room
        roomCode={roomCode}
        setRoomCode={setRoomCode}
        setPage={setPage}
      />
    );
  }


  /* DASHBOARD */

  if (page === "dashboard") {

    return (
      <Dashboard
        userName={userName}
        friends={friends}
        roomCode={roomCode}
        setPage={setPage}
      />
    );
  }


  /* SOS */

  if (page === "sos") {

    return (
      <SOS
        setPage={setPage}
      />
    );
  }


  /* PROFILE */

  if (page === "profile") {

    return (
      <Profile
        userName={userName}
        setUserName={setUserName}
        setPage={setPage}
      />
    );
  }


  /* DESTINATIONS */

  if (page === "chennai") {

    return (
      <DestinationPage
        name="Chennai"
        image="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80"
        setPage={setPage}
      />
    );
  }


  if (page === "munnar") {

    return (
      <DestinationPage
        name="Munnar"
        image="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80"
        setPage={setPage}
      />
    );
  }


  if (page === "madurai") {

    return (
      <DestinationPage
        name="Madurai"
        image="https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&w=1200&q=80"
        setPage={setPage}
      />
    );
  }


  if (page === "alleppey") {

    return (
      <DestinationPage
        name="Alleppey"
        image="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80"
        setPage={setPage}
      />
    );
  }


  /* SERVICES */

  if (page === "hotels") {

    return (
      <ServicePage
        title="Hotels"
        icon="🏨"
        description="Find comfortable stays for your destination and budget."
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
        setPage={setPage}
      />
    );
  }


  if (page === "transport") {

    return (
      <ServicePage
        title="Transport"
        icon="🚌"
        description="Explore convenient transport options for your journey."
        image="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80"
        setPage={setPage}
      />
    );
  }


  if (page === "spots") {

    return (
      <ServicePage
        title="Local Spots"
        icon="📍"
        description="Discover attractions, hidden places and local experiences."
        image="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80"
        setPage={setPage}
      />
    );
  }


  if (page === "assistant") {

    return (
      <Assistant
        setPage={setPage}
      />
    );
  }


  return (
    <Home
      setPage={setPage}
    />
  );
}


export default App;