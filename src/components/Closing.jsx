
import { Reveal } from '../animations/Reveal'
import {
  contact,
  email,
  message,
  profile,
  university
} from '../data/profile'
import './desk.css'
import { Action, Arrow, Label } from './UI'

export function ChairmanMessage() {
  return (
    <section id="message" tabIndex={-1} aria-labelledby="message-title" className="desk wrap">
      <header>
        <Label>From the Chairman’s desk</Label>
        <h2 id="message-title">The Chairman’s <em>welcome.</em></h2>
      </header>

      <figure>
        <img
          src={`${import.meta.env.BASE_URL}images/chairman-desk2.webp`}
          alt={`Illustrated portrait of ${profile.name} raising one finger`}
          width="1254" height="1254" loading="lazy" decoding="async"
        />
        <figcaption>
          {profile.name}
          <span>{profile.role}</span>
        </figcaption>
      </figure>

      <Reveal className="desk-letter">
        <blockquote lang="hi" cite={message}>“विश्वविद्यालय उच्च शिक्षा का केंद्र होता है।”</blockquote>
        <p>
          In his welcome message, Dr. Gautam describes higher education as a way
          to serve society and widen opportunities for young people in Bundelkhand.
        </p>
        <p>
          He calls for programs that develop practical skills and improve employment
          prospects, alongside relevant research and modern libraries and laboratories.
        </p>
        <p>
          He also asks students to use their time at university to develop
          their abilities and grow as individuals.
        </p>
        <Action href={message} kind="link">Read the full message in Hindi</Action>
      </Reveal>
    </section>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="contact"
    >
      <Reveal className="wrap contact__inner">
        <div className="contact__intro">
          <Label>Professional enquiries</Label>
          <h2 id="contact-title">Let’s create a <em>meaningful impact.</em></h2>
          <p>
            For conversations around education, institutional
            development, innovation, and meaningful collaborations.
          </p>
          <Action href={contact} kind="outline">Contact the university</Action>
        </div>
        <dl className="contact__details">
          <div>
            <dt>University email</dt>

            <dd>
              <a href={`mailto:${email}`}>
                {email}
                <Arrow direction="diagonal" />
              </a>
            </dd>
          </div>

          <div>
            <dt>Official website</dt>

            <dd>
              <a href={university}>
                skuindia.ac.in
                <Arrow direction="diagonal" />
              </a>
            </dd>
          </div>

          <div>
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>

        </dl>
      </Reveal>

    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer bg-primary text-light">
      <div className="wrap footer__inner">
        <a className="footer__brand" href={`${import.meta.env.BASE_URL}#home`}>
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" loading="lazy" />
          <span>
            {profile.name}
            <small>{profile.role}</small>
          </span>
        </a>
        <a className="footer__credit" href="https://ntechzy.in/">
          <span>Developed by <strong>Ntechzy Pvt. Ltd.</strong></span>
          <Arrow direction="diagonal" />
        </a>
      </div>
    </footer>
  )
}
