
import { HeroReveal } from '../animations/Reveal'
import { photos } from '../data/photos'
import { profile } from '../data/profile'
import { Photo } from './UI'

export default function Hero() {
  const portrait = photos.about

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center bg-background pb-12 pt-28 lg:pb-16 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-12">

        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">

          {/* Left Content */}
          <HeroReveal className="relative order-2 px-2 sm:px-6 lg:order-1 lg:px-10">

            <p className="eyebrow">
              {profile.role}
            </p>

            <h1
              id="hero-title"
              className="mb-7 !text-4xl sm:!text-5xl xl:!text-6xl 2xl:!text-7xl"
            >
              Dr. Pushpendra
              <span className="mt-2 block text-gold-ink">
                Singh Gautam
              </span>
            </h1>

            <p className="max-w-xl text-base !font-normal !leading-relaxed text-muted! sm:text-lg">
              Supporting research and helping students across
              Bundelkhand develop practical skills.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">

              <a
                href="#leadership"
                className="inline-flex items-center gap-6 bg-primary! px-7 py-4 text-sm font-semibold text-light! transition-colors duration-300 hover:bg-foreground!"
              >
                Explore the university
                <span aria-hidden="true">→</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-6 border border-primary px-7 py-4 text-sm font-semibold text-primary! transition-colors duration-300 hover:bg-primary! hover:text-light!"
              >
                Get in touch
                <span aria-hidden="true">→</span>
              </a>

            </div>
          </HeroReveal>

          {/* Portrait: First on Mobile */}
          <HeroReveal
            delay={0.08}
            className="order-1 flex w-full min-w-0 items-center justify-center lg:order-2"
          >
            <Photo
              image={portrait}
              eager
              className="block rounded-xl !w-full !h-auto !max-w-full !object-contain lg:!w-[580px] lg:!h-[78svh] lg:!object-cover lg:!object-top"
            />
          </HeroReveal>

        </div>
      </div>
    </section>
  )
}
