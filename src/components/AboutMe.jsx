import './AboutMe.css'

const AboutMe = () => {
  const email = 'waldemar@visualstorytelling.se'
  return (
    <div className="about-editorial">
      <section className="about-editorial__section" aria-labelledby="about-heading">
        <h2 id="about-heading">About me</h2>
        <div className="about-editorial__copy">
          <p className="about-editorial__intro">I’m Waldemar, a filmmaker and photographer based in Stockholm. Making films gives me a reason to ask questions, meet people and enter worlds I know little about.</p>
          <p>My background is in fashion, sports and commercial photography. Over time, I’ve become increasingly drawn to people’s experiences, choices and ways of seeing the world. Today, I explore those stories through documentary filmmaking, interviews and dramatised scenes.</p>
          <p>I want to stay open and curious, and be present for the moments I couldn’t have planned. That openness has shaped both my life and my work as a photographer and director.</p>
        </div>
      </section>
      <section className="about-editorial__section about-editorial__story" aria-labelledby="story-heading">
        <h2 id="story-heading">What’s your story?</h2>
        <div className="about-editorial__copy">
          <p>I develop and produce films in close collaboration with my clients, helping define the story, its purpose and the audience it needs to reach. I welcome early involvement, from concept development and storyboarding through to production.</p>
          <p>I can take responsibility for the complete film or contribute at specific stages — including filming, editing, colour grading, sound and graphics. Final delivery is adapted to the formats and platforms each project requires.</p>
          <p>If you have a film project in mind, get in touch to discuss how I can help.</p>
        </div>
      </section>
      <footer id="contact" className="about-editorial__contact">
        <div><h3>Waldemar Hansson</h3><a href={`mailto:${email}`}>{email}</a><a href="tel:+46707313741">+46 707 31 37 41</a></div>
        <address>Karlbergsvägen 69a<br />113 35 Stockholm</address>
        <a className="about-editorial__social" href="https://www.instagram.com/waldemarhansson/" aria-label="Waldemar Hansson on Instagram"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg></a>
      </footer>
    </div>
  )
}
export default AboutMe
