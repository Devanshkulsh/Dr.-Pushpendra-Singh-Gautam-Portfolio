import { Reveal } from '../animations/Reveal'
import { contact, email, message, navigation, profile, university } from '../data/profile'
import { photos } from '../data/photos'
import { Action, Arrow, Label, Monogram, Photo } from './UI'

export function ChairmanMessage() {
  return (
    <section id="message" tabIndex={-1} className="bg-beige">
      <div className="section wrap message">
        <Reveal as="figure" className="message__portrait" image><Photo image={photos.portrait} /></Reveal>
        <Reveal className="message__copy">
          <Label>From the Chairman’s desk</Label>
          <h2>The Chairman’s <em>welcome.</em></h2>
          <blockquote lang="hi" cite={message}>“विश्वविद्यालय उच्च शिक्षा का केंद्र होता है।”</blockquote>
          <p>In his welcome message, Dr. Gautam describes higher education as a way to serve society and widen opportunities for young people in Bundelkhand. He calls for programs that develop practical skills and improve employment prospects, alongside relevant research and modern libraries and laboratories. He also asks students to use their time at university to develop their abilities and grow as individuals.</p>
          <p className="signature">{profile.name}</p>
          <p className="signature-role">{profile.role}</p>
          <Action href={message} kind="link">Read the full message in Hindi</Action>
        </Reveal>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="section wrap contact">
      <Reveal>
        <Label>Professional enquiries</Label>
        <h2>Let’s create a <em>meaningful impact.</em></h2>
        <p>For conversations around education, institutional development, innovation, and meaningful collaborations.</p>
        <Action href={contact}>Contact the university</Action>
      </Reveal>
      <Reveal className="contact__details">
        <dl>
          <div><dt>University email</dt><dd><a href={`mailto:${email}`}>{email}<Arrow direction="diagonal" /></a></dd></div>
          <div><dt>Official website</dt><dd><a href={university}>skuindia.ac.in<Arrow direction="diagonal" /></a></dd></div>
          <div><dt>Location</dt><dd>{profile.location}</dd></div>
        </dl>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer bg-primary text-light">
      <div className="wrap">
        <div className="footer__main">
          <a className="footer__brand" href="#home"><Monogram /><span><strong>{profile.name}</strong><small>{profile.role}</small></span></a>
          <nav aria-label="Footer navigation">
            {navigation.slice(1).map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
          <a className="footer__top" href="#home">Back to top <Arrow direction="up" /></a>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
          <a href={university}>Shri Krishna University <Arrow direction="diagonal" /></a>
        </div>
      </div>
    </footer>
  )
}
