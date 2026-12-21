import { Label } from './UI'

// Figures and campaign history from Dr. Gautam’s परिचय-पत्र, pages 2–3.
const highlights = [
  ['4,000+', 'students found work with industrial, automotive and other employers'],
  ['40,000+', 'saplings planted on campuses and in an adopted village'],
  ['5,000+', 'national flags distributed free during Har Ghar Tiranga'],
]

const projects = [
  ['Student awards and dialogue', [
    'Students who scored at least 60% in the 2023 high school and intermediate board exams received shields and certificates. The awards also included a ₹20,000 voucher towards an electric scooter.',
    'Thousands of young people joined Dr. Mohan Yadav and V. D. Sharma for a discussion on the National Education Policy and youth policy. A separate student dialogue with Dr. Virendra Kumar Khatik covered substance abuse prevention, employment and start-ups.',
  ]],
  ['Health and relief', [
    'The university hosted free health checks and a blood donation camp. Dr. Gautam donated blood alongside students, faculty and staff.',
    'During the COVID-19 pandemic, he arranged supplies of groceries, vegetables and prepared meals for local families.',
  ]],
  ['Civic events and recognition', [
    'A former chief minister honoured Dr. Gautam at an event held by the Loktantra Senani Sangh at the Chief Minister’s residence to commemorate the Emergency.',
    'Dr. Gautam also welcomed former Madhya Pradesh Chief Minister Shivraj Singh Chouhan to Nowgong.',
  ]],
  ['Bundeli culture and community life', [
    'Dr. Gautam gave performers a stage for Mauniya, a traditional folk dance of Bundelkhand. He honoured educators and members of the Brahmin community on Guru Purnima and recognised women’s contributions at community events.',
    'In Silver City, Nowgong, he joined the ground-breaking ceremony for a temple dedicated to Sant Ravidas. He also donated an acre of land for a cow shelter and organised a gathering to make clay Shivlings and share a community meal.',
    'For Har Ghar Tiranga, participants formed a human chain in the shape of India to encourage others to take part.',
  ]],
]

const campaigns = [
  ['2008–2022', 'Took part in Bharatiya Janata Party (BJP) outreach during municipal elections in Chhatarpur.'],
  ['2014', 'Supported the BJP’s Lok Sabha campaign in Hamirpur, Uttar Pradesh, through digital outreach and social media.'],
  ['2018', 'Managed Harishankar Khatik’s Assembly campaign in Jatara and supported the BJP campaign in Chhatarpur.'],
  ['2020', 'Managed Govind Singh Rajput’s by-election campaign in Surkhi, Sagar district, and joined voter outreach in Bada Malhera.'],
  ['2022', 'Managed Rakesh Goswami’s campaign in Mahoba during the Uttar Pradesh Assembly elections.'],
]

export default function PublicService() {
  return (
    <section id="service" tabIndex={-1} aria-labelledby="service-title" className="my-6 bg-surface">
      <div className="wrap py-12 lg:py-20">
        <Label>Public service</Label>
        <h2 id="service-title">Beyond the <em>campus.</em></h2>
        <dl className="my-10 grid gap-6 md:grid-cols-3 lg:gap-14">
          {highlights.map(([value, description]) => (
            <div key={value} className="flex flex-col border-t-2 border-accent pt-5">
              <dt className="mt-3 max-w-sm leading-relaxed text-muted">{description}</dt>
              <dd className="order-first text-4xl font-bold tracking-tight text-primary lg:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-10 border-t border-subtle pt-9 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="mb-5 text-2xl">Community initiatives</h3>
            {projects.map(([title, paragraphs], index) => (
              <details key={title} open={index === 0} className="border-b border-subtle">
                <summary className="cursor-pointer py-4 font-semibold marker:text-gold-ink">
                  {title}
                </summary>
                {paragraphs.map(text => <p key={text} className="mb-4 text-muted">{text}</p>)}
              </details>
            ))}
          </div>
          <div>
            <h3 className="mb-6 text-2xl">Political work</h3>
            <ol className="ml-1 border-l border-subtle">
              {campaigns.map(([year, description]) => (
                <li key={year} className="relative grid gap-1 pb-5 pl-5 sm:grid-cols-[6.5rem_1fr]">
                  <span aria-hidden="true" className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-accent" />
                  <strong className="leading-7">{year}</strong>
                  <p className="text-muted">{description}</p>
                </li>
              ))}
            </ol>
            <p className="border-t border-subtle pt-5 text-muted">
              Dr. Gautam reports helping more than 1,000 young people join the BJP
              and connecting 10,000 intellectuals with the party through seminars
              across Madhya Pradesh.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
