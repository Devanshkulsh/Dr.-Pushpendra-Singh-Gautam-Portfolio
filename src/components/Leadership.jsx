import { Reveal } from '../animations/Reveal'
import { initiatives, message, principles, priorities, profile, university } from '../data/profile'
import { photos } from '../data/photos'
import { Action, Label, Photo } from './UI'

export function About() {
  return (
    <section id="about" tabIndex={-1} className="section wrap about">
      <Reveal as="figure" className="about__image" image>
        <Photo image={photos.about} />
        <figcaption>{profile.name}</figcaption>
      </Reveal>
      <Reveal className="about__copy">
        <Label>About the chairman</Label>
        <h2>A vision beyond <em>boundaries.</em></h2>
        <p className="lead">For Dr. Pushpendra Singh Gautam, higher education has a responsibility to the region it serves.</p>
        <p>As Chairman of Shri Krishna University in Chhatarpur, he places regional needs at the centre of institutional development. His welcome message calls for wider access to education in Bundelkhand, supported by modern academic facilities, relevant research and practical learning.</p>
        <Action href="#message" kind="link" direction="right">Read the Chairman’s message</Action>
      </Reveal>
    </section>
  )
}

export function Philosophy() {
  return (
    <section className="philosophy bg-sage">
      <div className="section wrap philosophy__grid">
        <Reveal>
          <Label>Leadership philosophy</Label>
          <h2>Education that creates <em>possibilities.</em></h2>
        </Reveal>
        <div className="principles">
          {principles.map(([title, description], index) => (
            <Reveal as="article" key={title} className="principle">
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function University() {
  return (
    <section id="leadership" tabIndex={-1} className="section wrap university">
      <Reveal className="university__head">
        <div><Label>Institutional leadership</Label><h2>Shri Krishna <em>University.</em></h2></div>
        <p>Based in Chhatarpur, Madhya Pradesh, the university brings higher education closer to students in Bundelkhand.</p>
      </Reveal>
      <Reveal as="figure" className="university__image" image>
        <Photo image={photos.campus} sizes="92vw" />
        <figcaption>
          <div><span>Established</span><time dateTime="2018-05-26">26 May 2018</time></div>
          <div><span>Location</span><strong>Chhatarpur, Madhya Pradesh</strong></div>
          <Action href={university} kind="outline">Visit the university</Action>
        </figcaption>
      </Reveal>
    </section>
  )
}

export function Vision() {
  return (
    <section id="vision" tabIndex={-1} className="vision bg-primary text-light">
      <div className="section wrap vision__grid">
        <Reveal className="vision__intro">
          <Label>Vision & future</Label>
          <h2>Building institutions.<br /><em>Empowering generations.</em></h2>
          <p>The Chairman’s vision connects the opportunities available to students with the long-term needs of Bundelkhand.</p>
          <div className="sculpture" aria-hidden="true">
            {Array.from({ length: 7 }, (_, index) => <i key={index} style={{ '--level': index }} />)}
          </div>
        </Reveal>
        <ol className="vision__list">
          {priorities.map(([title, description]) => <li key={title}><Reveal><h3>{title}</h3><p>{description}</p></Reveal></li>)}
        </ol>
      </div>
    </section>
  )
}

export function Initiatives() {
  return (
    <section id="initiatives" tabIndex={-1} className="section wrap initiatives">
      <Reveal className="university__head">
        <div><Label>Initiatives & areas of focus</Label><h2>Learning across <em>disciplines.</em></h2></div>
        <p>The Chairman’s welcome message identifies fields of study and research that can expand opportunities for students in Bundelkhand.</p>
      </Reveal>
      <div className="initiatives__list">
        {initiatives.map(([title, description, image], index) => (
          <Reveal as="article" className="initiative" key={title}>
            <div className="initiative__photo"><Photo image={photos[image]} sizes="(max-width: 560px) 90vw, 30vw" /></div>
            <span aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </Reveal>
        ))}
      </div>
      <Action href={message} kind="link">Read the original priorities</Action>
    </section>
  )
}
