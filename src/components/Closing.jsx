
import { Reveal } from '../animations/Reveal'
import {
  contact,
  email,
  message,
  navigation,
  profile,
  university
} from '../data/profile'
import { photos } from '../data/photos'
import { Action, Arrow, Label, Monogram } from './UI'

export function ChairmanMessage() {
  const portrait = photos.heroPortrait

  return (
    <section
      id="message"
      tabIndex={-1}
      aria-labelledby="message-title"
      className="relative isolate w-full overflow-hidden !bg-[#fcfcfc] py-16 ![font-family:Inter,Arial,sans-serif] lg:py-24"
    >

      {/* Top Right Golden Curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 h-[150px] w-[190px] overflow-hidden lg:h-[250px] lg:w-[350px]"
      >
        <div className="absolute -right-[100px] -top-[150px] h-[260px] w-[260px] rounded-full border-[25px] border-[#d4af37] lg:-right-[170px] lg:-top-[250px] lg:h-[450px] lg:w-[450px] lg:border-[45px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">

          {/* Chairman Image */}
          <Reveal
            as="figure"
            className="!m-0 flex w-full items-center justify-center"
            image
          >
            <img
              src={
                typeof portrait === 'string'
                  ? portrait
                  : portrait.src
              }
              alt={profile.name}
              loading="lazy"
              className="block !h-auto !w-full !max-w-[580px] !object-contain !object-top"
            />
          </Reveal>

          {/* Chairman Message */}
          <Reveal className="px-2 sm:px-6 lg:px-8">

            <p className="mb-6 text-sm font-semibold uppercase tracking-[3px] !text-[#b38b35]">
              From the Chairman’s desk
            </p>

            <h2
              id="message-title"
              className="mb-7 ![font-family:Inter,Arial,sans-serif] !text-4xl !font-extrabold !leading-[1.12] !tracking-[-0.035em] !text-black sm:!text-5xl xl:!text-6xl"
            >
              The Chairman’s
              <span className="mt-2 block !text-[#b38b35]">
                welcome.
              </span>
            </h2>

            {/* Hindi Quote */}
            <blockquote
              lang="hi"
              cite={message}
              className="my-7 !border-l-2 !border-[#d4af37] pl-5 !text-xl !font-medium !leading-relaxed !text-black sm:!text-2xl"
            >
              “विश्वविद्यालय उच्च शिक्षा का केंद्र होता है।”
            </blockquote>

            {/* Message Description */}
            <p className="max-w-2xl text-base !font-normal !leading-[1.85] !text-gray-600 sm:text-lg">
              In his welcome message, Dr. Gautam describes
              higher education as a way to serve society and
              widen opportunities for young people in Bundelkhand.

              He calls for programs that develop practical skills
              and improve employment prospects, alongside relevant
              research and modern libraries and laboratories.

              He also asks students to use their time at university
              to develop their abilities and grow as individuals.
            </p>

            {/* Signature */}
            <div className="mt-8">

              <p className="!text-2xl !font-bold !leading-tight !text-black sm:!text-3xl">
                {profile.name}
              </p>

              <p className="mt-2 text-sm !text-gray-600 sm:text-base">
                {profile.role}
              </p>

            </div>

            {/* Read Message Button */}
            <div className="mt-8">
              <a
                href={message}
                className="inline-flex items-center gap-6 !bg-black px-7 py-4 text-sm font-semibold !text-white transition-colors duration-300 hover:!bg-neutral-800"
              >
                Read the full message in Hindi
                <span aria-hidden="true">→</span>
              </a>
            </div>

          </Reveal>

        </div>
      </div>

    </section>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="section wrap contact"
    >
      <Reveal>

        <Label>Professional enquiries</Label>

        <h2>
          Let’s create a <em>meaningful impact.</em>
        </h2>

        <p>
          For conversations around education, institutional
          development, innovation, and meaningful collaborations.
        </p>

        <Action href={contact}>
          Contact the university
        </Action>

      </Reveal>

      <Reveal className="contact__details">
        <dl>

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
      <div className="wrap">

        <div className="footer__main">

          <a className="footer__brand" href="#home">
            <Monogram />

            <span>
              <strong>{profile.name}</strong>
              <small>{profile.role}</small>
            </span>
          </a>

          <nav aria-label="Footer navigation">
            {navigation.slice(1).map(([id, title]) => (
              <a key={id} href={`#${id}`}>
                {title}
              </a>
            ))}
          </nav>

          <a className="footer__top" href="#home">
            Back to top
            <Arrow direction="up" />
          </a>

        </div>

        <div className="footer__bottom">

          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>

          <span>{profile.location}</span>

          <a href={university}>
            Shri Krishna University
            <Arrow direction="diagonal" />
          </a>

        </div>
      </div>
    </footer>
  )
}
