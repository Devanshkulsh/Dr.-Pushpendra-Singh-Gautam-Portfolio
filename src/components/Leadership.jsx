
import './chairman.css'
import { Reveal } from '../animations/Reveal'
import {
  initiatives,
  message,
  principles,
  socialLinks,
  university
} from '../data/profile'
import { photos } from '../data/photos'
import { Action, Label, Photo } from './UI'

const socialIcons = {
  LinkedIn: <path fill="currentColor" d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M3.3 9h3.4v12H3.3zM9 9h3.4v1.6c.8-1.3 2-2 3.8-2 3.5 0 4.8 2.2 4.8 5.6V21h-3.6v-6.2c0-1.9-.6-3-2.2-3-1.7 0-2.6 1.2-2.6 3V21H9z" />,
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r=".4" />
    </g>
  ),
  Facebook: <path fill="currentColor" d="M14 22v-9h3l.6-3.5H14V7.2c0-1 .5-1.9 2-1.9h1.8V2.2C17 2 16 2 15 2c-3.3 0-5 2-5 5.3v2.2H7V13h3v9z" />,
}

export function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="chairman">
      <Reveal>
        <div className="chairman-intro">
          <figure>
            <Photo image={photos.portrait} />
          </figure>
          <div>
            <h2 id="about-title">About the chairman</h2>
            <p className="chairman-subtitle">Education in Madhya Pradesh.</p>
            <p>
              Dr. Pushpendra Singh Gautam chairs Shri Krishna University
              in Chhatarpur and Aryavart University in Bhopal.
            </p>
            <p>
              He holds a Ph.D. in Education, an M.Sc. in Chemistry and a B.Ed.
              In his book <cite lang="hi">शैक्षिक प्रबंधन</cite> (Educational Management),
              he shares his views on how educational institutions are run.
            </p>
            <Action href="#message" kind="link">Read the Chairman’s message</Action>
          </div>
        </div>
        <p>
          As regional president of Bharatiya Shikshan Mandal in Mahakoshal,
          he helps organise workshops, study groups and membership drives
          focused on Indian culture and education.
        </p>
        <div className="chairman-socials">
          {Object.entries(socialLinks).map(([name, url]) => (
            <a key={name} href={url || undefined} aria-label={name}
              aria-disabled={!url} title={name} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
                {socialIcons[name]}
              </svg>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export function Philosophy() {
  return (
    <section className="philosophy bg-surface">
      <div className="section wrap philosophy__grid">

        <Reveal>
          <Label>Leadership philosophy</Label>

          <h2>
            Education that creates <em>possibilities.</em>
          </h2>
        </Reveal>

        <div className="principles">
          {principles.map(([title, description], index) => (
            <Reveal
              as="article"
              key={title}
              className="principle"
            >
              <span aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}

export function University() {
  return (
    <section
      id="leadership"
      tabIndex={-1}
      className="section university"
    >
      <Reveal className="wrap university__intro">
        <Label>Institutional leadership</Label>
        <h2>Shri Krishna <em>University.</em></h2>
        <dl className="university__facts">
          <div>
            <dt>Established</dt>
            <dd><time dateTime="2018-05-26">26 May 2018</time></dd>
          </div>
          <div>
            <dt className="university__location">Location</dt>
            <dd>Chhatarpur, Madhya Pradesh</dd>
          </div>
        </dl>
      </Reveal>

      <Reveal
        as="figure"
        className="university__image"
        image
      >
        <a href={university} aria-label="Visit Shri Krishna University’s website">
          <Photo image={photos.campus} sizes="100vw" />
        </a>
      </Reveal>

    </section>
  )
}

export function Initiatives() {
  return (
    <section
      id="initiatives"
      tabIndex={-1}
      className="section wrap initiatives"
    >
      <Reveal className="university__head">
        <div>
          <Label>Initiatives & areas of focus</Label>

          <h2>
            Learning across <em>disciplines.</em>
          </h2>
        </div>

        <p>
          The Chairman’s welcome message identifies fields
          of study and research that can expand opportunities
          for students in Bundelkhand.
        </p>
      </Reveal>

      <div className="initiatives__list">
        {initiatives.map(([title, description, image], index) => (
          <Reveal
            as="article"
            className="initiative"
            key={title}
          >
            <div className="initiative__photo">
              <Photo
                image={photos[image]}
                sizes="(max-width: 560px) 90vw, 30vw"
              />
            </div>

            <span aria-hidden="true">0{index + 1}</span>

            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Action href={message} kind="link">
        Read the original priorities
      </Action>

    </section>
  )
}
