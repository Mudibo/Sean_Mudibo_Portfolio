import profileImage from '../assets/hero.png'

function AboutMe() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <article className="about-card">
          <div className="about-media-wrap">
            <img
              src={profileImage}
              alt="Sean Mudibo planning data workflows and systems architecture"
              className="about-media"
            />
          </div>
          <div className="about-content">
            <div className="section-heading">
              <h2 id="about-title" className="gradient-heading">Who am I?</h2>
            </div>
            <p>
              I'm Sean Mudibo, a Computer Science student driven by a curiosity to understand how software works, from the systems behind modern web applications to 
              the algorithms that enable machines to learn from data. 
              Building full stack applications has taught me how ideas evolve into products, 
              while machine learning has shown me that software can do more than follow instructions. 
              It can learn from data and make informed decisions.
            </p>
            <p>
             I enjoy building technology that is practical, reliable, 
             and designed with purpose. Whether I'm developing an application or experimenting with machine learning models, 
             I value thoughtful engineering, continuous learning, and solving problems that matter. 
             I'm always excited to take on new challenges, collaborate with others, and build software that people genuinely enjoy using.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default AboutMe
