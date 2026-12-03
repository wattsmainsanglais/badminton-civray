import { content as t, social, venues } from './content'
import { FacebookIcon, InstagramIcon, MailIcon } from './SocialIcons'

const mapSrc = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`
const directionsHref = (q: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-sky/15 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#top" className="font-display text-lg font-extrabold text-club">
            CBL<span className="text-sky">86</span>
          </a>
          <ul className="hidden gap-5 text-sm font-semibold text-ink sm:flex">
            <li><a className="hover:text-club" href="#club">{t.nav.club}</a></li>
            <li><a className="hover:text-club" href="#creneaux">{t.nav.schedule}</a></li>
            <li><a className="hover:text-club" href="#adhesion">{t.nav.join}</a></li>
            <li><a className="hover:text-club" href="#photos">{t.nav.photos}</a></li>
            <li><a className="hover:text-club" href="#questions">{t.nav.faq}</a></li>
            <li><a className="hover:text-club" href="#contact">{t.nav.contact}</a></li>
          </ul>
          <div className="flex gap-2 sm:hidden">
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full p-2 text-club hover:bg-mist">
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full p-2 text-club hover:bg-mist">
              <InstagramIcon className="h-5 w-5" />
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* Hero: the club banner is the logo */}
        <section className="net-bg relative overflow-hidden">
          <div className="mx-auto max-w-5xl px-4 pb-14 pt-8 text-center sm:pt-12">
            <h1>
              <picture>
                <source media="(max-width: 640px)" srcSet="/images/banner-800.webp" />
                <img
                  src="/images/banner-1600.webp"
                  alt="Civray Badminton Loisir 86"
                  width={1568}
                  height={704}
                  className="mx-auto w-full max-w-3xl"
                  fetchPriority="high"
                />
              </picture>
              <span className="mt-6 block font-display text-xl font-bold text-club sm:text-2xl">{t.hero.heading}</span>
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-lg text-ink sm:text-xl">{t.hero.tagline}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#creneaux"
                className="rounded-full bg-club px-7 py-3 font-display font-bold text-white shadow-lg shadow-club/25 transition hover:bg-sky"
              >
                {t.hero.cta}
              </a>
            </div>
          </div>
        </section>

        {/* Club intro */}
        <section id="club" className="py-16">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{t.club.title}</h2>
            {t.club.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-lg leading-relaxed text-ink">{p}</p>
            ))}
          </div>
        </section>

        {/* Schedule */}
        <section id="creneaux" className="bg-mist py-16">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{t.schedule.title}</h2>
            <p className="mt-2 text-ink/80">{t.schedule.intro}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {t.schedule.sessions.map((s) => {
                const v = venues[s.venue]
                return (
                  <article key={s.day} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sky/15">
                    <div className="flex items-start justify-between gap-4 p-6">
                      <div>
                        <h3 className="font-display text-2xl font-extrabold text-club">{s.day}</h3>
                        <p className="mt-1 text-xl font-bold text-ink">{s.time}</p>
                        <p className="mt-3 font-semibold text-ink">{v.hall}</p>
                        <p className="text-sm text-ink/70">{v.address}</p>
                      </div>
                      <a
                        href={directionsHref(v.mapQuery)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 rounded-full border border-club px-4 py-2 text-sm font-bold text-club hover:bg-club hover:text-white"
                      >
                        {t.schedule.directions}
                      </a>
                    </div>
                    <iframe
                      title={`${s.place} map`}
                      src={mapSrc(v.mapQuery)}
                      className="h-56 w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Membership + English speakers */}
        <section id="adhesion" className="py-16">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
            <div className="rounded-2xl bg-ink p-8 text-white">
              <h2 className="font-display text-3xl font-extrabold">{t.join.title}</h2>
              <p className="mt-4 font-display text-white">
                <span className="text-6xl font-extrabold text-sky">{t.join.price}</span>{' '}
                <span className="text-lg">{t.join.per}</span>
              </p>
              <p className="mt-4 text-white/90">{t.join.text}</p>
              {/* Bullet points hidden 3 Dec: the Questions fréquentes section covers them.
              <ul className="mt-6 space-y-2">
                {t.join.points.map((p) => (
                  <li key={p} className="flex gap-3 text-white">
                    <span className="text-sky" aria-hidden>●</span>
                    {p}
                  </li>
                ))}
              </ul>
              */}
            </div>
            <div className="net-bg flex flex-col justify-center rounded-2xl border-2 border-sky/30 p-8">
              <p className="text-4xl" aria-hidden>🇬🇧 🏸 🇫🇷</p>
              <h2 lang="en" className="mt-4 font-display text-3xl font-extrabold text-club">{t.english.title}</h2>
              <p lang="en" className="mt-3 text-lg text-ink">{t.english.text}</p>
            </div>
          </div>
        </section>

        {/* Photos */}
        <section id="photos" className="bg-mist py-16">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{t.photos.title}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {['hall-wide', 'hall-doubles', 'hall-pair'].map((p, i) => (
                <img
                  key={p}
                  src={`/images/${p}-1200.webp`}
                  srcSet={`/images/${p}-700.webp 700w, /images/${p}-1200.webp 1200w`}
                  sizes={i === 0 ? '(min-width: 1024px) 992px, 100vw' : '(min-width: 1024px) 488px, (min-width: 640px) 50vw, 100vw'}
                  alt={t.photos.alts[i]}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className={`aspect-[4/3] w-full rounded-2xl object-cover ${i === 0 ? 'sm:col-span-2 sm:aspect-[16/8]' : ''}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Questions */}
        <section id="questions" className="py-16">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{t.faq.title}</h2>
            <div className="mt-8 divide-y divide-sky/20">
              {t.faq.items.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="font-display text-lg font-bold text-club">{f.q}</h3>
                  <p className="mt-1 text-ink">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-mist py-16 text-center">
          <div className="mx-auto max-w-xl px-4">
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{t.contact.title}</h2>
            <p className="mt-3 text-ink/80">{t.contact.text}</p>
            <a
              href={`mailto:${social.email}`}
              className="mt-8 inline-flex items-center gap-3 rounded-2xl border-2 border-club px-6 py-4 text-lg font-bold text-club hover:bg-club hover:text-white"
            >
              <MailIcon className="h-6 w-6 shrink-0" />
              <span className="break-all">{social.email}</span>
            </a>
            <div className="mt-6 flex justify-center gap-4">
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-club px-6 py-3 font-bold text-white hover:bg-sky">
                <FacebookIcon className="h-5 w-5" />
                Facebook
              </a>
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-club px-6 py-3 font-bold text-white hover:bg-sky">
                <InstagramIcon className="h-5 w-5" />
                Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-sky/15 py-6 text-center text-sm text-ink/70">
        <p suppressHydrationWarning>© {new Date().getFullYear()} Civray Badminton Loisir 86</p>
        <p className="mt-1">
          {t.footer.by}{' '}
          <a href="https://www.awattsdev.eu/fr" target="_blank" rel="noopener" className="font-semibold text-club hover:underline">
            awattsdev
          </a>
        </p>
      </footer>
    </>
  )
}
