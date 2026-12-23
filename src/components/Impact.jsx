import Counter from './Counter'
import { Arrow } from './UI'
import './impact.css'

const work = [
  {
    title: 'Books & publications',
    summary: '5 books published',
    details: <>
      Titles include <cite lang="hi">शैक्षिक अवधारणा</cite> and{' '}
      <cite lang="hi">शैक्षिक प्रबंधन</cite>.
    </>,
  },
  {
    title: 'Research & seminars',
    summary: '10 research papers and 10 seminars',
    details: 'Published 10 research papers and attended 10 seminars at the national and international levels.',
  },
  {
    title: 'Organisational leadership',
    summary: 'Mahakoshal leadership and the BJP Teachers’ Cell',
    details: 'Served as Mahakoshal regional vice president in 2021 and regional president in 2022. Completed primary and first-year RSS training. In 2026, the profile lists him as a state co-convener of the BJP Teachers’ Cell in Sagar.',
  },
  {
    title: 'Support for girls',
    summary: 'Education and wedding support for 10 girls',
    details: 'Supported the education and weddings of 10 girls who had lost their parents.',
  },
  {
    title: 'COVID-19 relief',
    summary: 'Meals, sanitiser, footwear and vaccination support',
    details: 'Helped provide meals, sanitiser and footwear, and supported access to vaccination during the COVID-19 pandemic.',
  },
  {
    title: 'Education & journalism',
    summary: 'From teacher education to university leadership and newspaper publishing',
    details: <>
      Helped establish teacher education colleges, schools, nursing institutions and industrial training institutes.
      His university work includes Shri Krishna University, Aryavart University and the groundwork for Yogeshwar University.
      He founded the Hindi newspaper <cite>Rajdhani Khabar</cite> in 2013 and served as editor for 13 years.{' '}
      <a href="#journey">See the milestones in Journey</a>.
    </>,
  },
]

export default function Impact() {
  return (
    <section className="impact section" id="impact" aria-labelledby="impact-title">
      <div className="wrap">
        <header className="impact__header">
          <h2 className="section-tab" id="impact-title">Impact</h2>
        </header>
        <div className="impact__layout">
          <div className="impact__employment">
            <h3>Employment created</h3>
            <dl>
              <div>
                <dt>People employed directly</dt>
                <Counter value={3000} />
              </div>
              <div>
                <dt>People employed indirectly</dt>
                <Counter value={25000} />
              </div>
            </dl>
            <a className="impact__icon impact__employment-link" href="#service" aria-label="Explore public service">
              <Arrow direction="down" />
            </a>
          </div>

          <div className="impact__cards">
            {work.map(({ title, summary, details }) => (
              <details className="impact__card" key={title}>
                <summary>
                  <span className="impact__card-title">{title}</span>
                  <span className="impact__summary">{summary}</span>
                  <span className="impact__icon" aria-hidden="true"><Arrow direction="down" /></span>
                </summary>
                <p>{details}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
