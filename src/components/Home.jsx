function Home() {
  return (
    <section id="home">
      <div className="home-container">
        {/* Left: Profile Picture */}
        <div className="home-image">
          <img src="/profile.jpg" alt="Profile" />
        </div>

        {/* Right: Text */}
        <div className="home-text">
          <h1>Hi, I’m Andrea Sarsaba 👋</h1>
          <p>I am an IT student passionate about web development and UI/UX design.</p>
          <div className="card">
            <h3>Interests & Goals</h3>
            <p>To become a full-stack developer and create professional websites.</p>
          </div>
          <div className="card">
            <h3>Biggest Accomplishment</h3>
            <p>Successfully building my first React project.</p>
            <p>Creating a Midterm projects and designing prototypes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;