
import { Reveal } from '../animations/Reveal'
import {
  initiatives,
  message,
  principles,
  priorities,
  university
} from '../data/profile'
import { photos } from '../data/photos'
import { Action, Label, Photo } from './UI'

export function About() {
  const portrait = photos.portrait

  return (
    <section
      id="about"
      tabIndex={-1}
      className="relative isolate w-full overflow-hidden bg-background pt-16 lg:pt-24"
    >

      {/* Top Right Golden Curve */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 h-[150px] w-[190px] overflow-hidden lg:h-[250px] lg:w-[350px]"
      >
        <div className="absolute -right-[100px] -top-[150px] h-[260px] w-[260px] rounded-full border-[25px] border-accent lg:-right-[170px] lg:-top-[250px] lg:h-[450px] lg:w-[450px] lg:border-[45px]" />
      </div>

      {/* About Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">

          {/* Left Image */}
          <Reveal
            as="figure"
            className="!m-0 flex w-full items-center justify-center"
            image
          >
            <Photo
              image={portrait}
              className="block !h-auto !w-full !max-w-[580px] !object-contain"
            />
          </Reveal>

          {/* Right Content */}
          <Reveal className="px-2 sm:px-6 lg:px-8">

            <p className="eyebrow">
              About the chairman
            </p>

            <h2 className="mb-7">
              A vision beyond
              <span className="mt-2 block text-gold-ink!">
                boundaries.
              </span>
            </h2>

            <p className="mb-6 !text-xl !font-semibold !leading-relaxed text-primary! lg:!text-2xl">
              For Dr. Pushpendra Singh Gautam, higher education
              has a responsibility to the region it serves.
            </p>

            <p className="max-w-2xl text-base !font-normal !leading-[1.85] text-muted! sm:text-lg">
              As Chairman of Shri Krishna University in
              Chhatarpur, he places regional needs at the centre
              of institutional development. His welcome message
              calls for wider access to education in Bundelkhand,
              supported by modern academic facilities, relevant
              research and practical learning.
            </p>

            {/* Button */}
            <div className="mt-8">
              <a
                href="#message"
                className="inline-flex items-center gap-6 bg-primary! px-7 py-4 text-sm font-semibold text-light! transition-colors duration-300 hover:bg-foreground!"
              >
                Read the Chairman’s message
                <span aria-hidden="true">→</span>
              </a>
            </div>

          </Reveal>

        </div>
      </div>

      {/* Bottom Golden Wave */}
      <div
        className="pointer-events-none relative z-0 mt-8 w-full overflow-hidden lg:-mt-20"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="block text-accent h-[75px] w-full sm:h-[110px] lg:h-[180px]"
        >
          <path
            d="M -40 85
               C 130 25, 310 10, 450 55
               C 640 125, 780 150, 980 112
               C 1160 74, 1335 105, 1480 175"
            fill="none"
            stroke="currentColor"
            strokeWidth="35"
          />
        </svg>
      </div>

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
      className="section wrap university"
    >
      <Reveal className="university__head">
        <div>
          <Label>Institutional leadership</Label>

          <h2>
            Shri Krishna <em>University.</em>
          </h2>
        </div>

        <p>
          Based in Chhatarpur, Madhya Pradesh, the university
          brings higher education closer to students in
          Bundelkhand.
        </p>
      </Reveal>

      <Reveal
        as="figure"
        className="university__image"
        image
      >
        <Photo image={photos.campus} sizes="92vw" />

        <figcaption>

          <div>
            <span>Established</span>
            <time dateTime="2018-05-26">
              26 May 2018
            </time>
          </div>

          <div>
            <span>Location</span>
            <strong>Chhatarpur, Madhya Pradesh</strong>
          </div>

          <Action href={university} kind="outline">
            Visit the university
          </Action>

        </figcaption>
      </Reveal>

    </section>
  )
}

export function Vision() {
  return (
    <section
      id="vision"
      tabIndex={-1}
      className="vision bg-primary text-light"
    >
      <div className="section wrap vision__grid">

        <Reveal className="vision__intro">
          <Label>Vision & future</Label>

          <h2>
            Building institutions.
            <br />
            <em>Empowering generations.</em>
          </h2>

          <p>
            The Chairman’s vision connects the opportunities
            available to students with the long-term needs
            of Bundelkhand.
          </p>

          <div className="sculpture" aria-hidden="true">
            {Array.from({ length: 7 }, (_, index) => (
              <i
                key={index}
                style={{ '--level': index }}
              />
            ))}
          </div>
        </Reveal>

        <ol className="vision__list">
          {priorities.map(([title, description]) => (
            <li key={title}>
              <Reveal>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            </li>
          ))}
        </ol>

      </div>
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
