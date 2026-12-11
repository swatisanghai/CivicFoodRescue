
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-cream text-ink">

      {/* Navigation */}
      <nav className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6 sm:py-4 md:px-10">

          <Link to="/" className="flex min-w-0 shrink items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl sm:h-10 sm:w-10">
              🌱
            </span>

            <span className="whitespace-nowrap text-base font-bold tracking-tight text-brand-900 sm:text-xl">
              CivicFood<span className="text-brand-500">Rescue</span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:gap-5 md:gap-7">
            <div className="hidden items-center gap-5 text-sm font-medium text-muted sm:flex md:gap-7">
              <a
                href="#about"
                className="transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-600"
              >
                About
              </a>

              <a
                href="#how-it-works"
                className="transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-600"
              >
                How It Works
              </a>
            </div>

            <Link
              to="/login"
              className="hidden text-sm font-semibold text-brand-800 transition hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-brand-600 sm:inline-flex"
            >
              Sign In
            </Link>

            <Link
              to="/roles"
              className="whitespace-nowrap rounded-lg bg-brand-700 px-3 py-2.5 text-xs font-semibold text-white! shadow-sm transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:rounded-xl sm:px-5 sm:py-3 sm:text-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-20 md:grid-cols-2 md:gap-10 md:px-10 md:py-24">

          <div className="min-w-0">
            <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-2 text-[10px] font-bold tracking-wider text-brand-800 sm:px-4 sm:text-sm">
              <span>🌿</span>
              <span>RESCUE FOOD. SUPPORT COMMUNITIES.</span>
            </div>

            <h1 className="max-w-2xl text-3xl leading-tight font-bold tracking-tight text-brand-900 min-[400px]:text-4xl sm:text-5xl md:text-6xl">
              Good Food Deserves
              <span className="block text-brand-600">
                Another Chance.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Connecting food businesses with community organizations
              to redistribute surplus food, support local communities,
              and reduce unnecessary waste.
            </p>

            <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
              <Link
                to="/roles"
                className="rounded-xl bg-brand-700 px-7 py-3.5 text-center text-sm font-semibold text-white! shadow-sm transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Join Our Community
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-brand-200 bg-white px-7 py-3.5 text-center text-sm font-semibold text-brand-800 transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Sign In
              </Link>
            </div>

            <p className="mt-5 text-sm leading-6 text-muted">
              A community-driven approach to making food go further.
            </p>
          </div>

          {/* Hero image */}
          <div className="relative mx-auto w-full min-w-0 max-w-lg">
            <div className="absolute -inset-2 rounded-3xl bg-brand-100/70 blur-2xl sm:-inset-4" />

            <div className="relative overflow-hidden rounded-2xl border border-brand-100 bg-white p-2 shadow-xl sm:rounded-3xl sm:p-3">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1000&auto=format&fit=crop&q=85"
                alt="Fresh vegetables and produce ready to be shared"
                className="h-56 w-full rounded-xl object-cover sm:h-80 sm:rounded-2xl md:h-96"
              />

              <div className="p-3 sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl">
                    🥬
                  </div>

                  <div className="min-w-0">
                    <p className="font-bold text-brand-900">
                      Food with a purpose
                    </p>

                    <p className="mt-1 text-sm leading-5 text-muted">
                      Connecting surplus with communities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="scroll-mt-20 bg-white px-4 py-14 sm:px-6 sm:py-20 md:px-10"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-widest text-brand-600">
            WHY CIVICFOODRESCUE?
          </p>

          <h2 className="mt-3 text-2xl leading-tight font-bold tracking-tight text-brand-900 sm:text-4xl">
            Together, We Can Make a Difference
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Our platform helps food donors, community organizations,
            and volunteers coordinate food redistribution so that
            surplus food can reach people and communities who need it.
          </p>
        </div>

        {/* Impact highlights */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-3">

          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-6 text-center">
            <div className="text-3xl">♻️</div>
            <h3 className="mt-3 font-bold text-brand-900">
              Reduce Food Waste
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Give surplus food another opportunity to be used.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-6 text-center">
            <div className="text-3xl">❤️</div>
            <h3 className="mt-3 font-bold text-brand-900">
              Support Communities
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Help connect available food with organizations serving people.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-6 text-center">
            <div className="text-3xl">🤝</div>
            <h3 className="mt-3 font-bold text-brand-900">
              Encourage Collaboration
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Bring donors, organizations, and volunteers together.
            </p>
          </div>

        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 md:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold tracking-widest text-brand-600">
              HOW IT WORKS
            </p>

            <h2 className="mt-3 text-2xl leading-tight font-bold tracking-tight text-brand-900 sm:text-4xl">
              Small Actions. Meaningful Impact.
            </h2>

            <p className="mt-4 leading-7 text-muted">
              Everyone has a role to play in helping good food reach
              the right place.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">

            <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-2xl">
                🥗
              </div>

              <h3 className="text-lg font-bold text-brand-900">
                Donors Share
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Food businesses list their available surplus food and
                provide pickup details.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-2xl">
                🤝
              </div>

              <h3 className="text-lg font-bold text-brand-900">
                Organizations Connect
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Community organizations discover available donations
                and arrange to receive them.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-2xl">
                🚚
              </div>

              <h3 className="text-lg font-bold text-brand-900">
                Volunteers Deliver
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Volunteers help coordinate pickups and move food
                from donors to recipient organizations.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-800 bg-brand-900 px-4 py-10 text-green-100 sm:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">

          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              <span className="text-lg font-bold text-white">
                CivicFoodRescue
              </span>
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-6 text-green-200">
              Rescue. Share. Nourish. Building stronger communities
              through food redistribution.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white">Explore</h3>

            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-green-200">
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>

              <a href="#about" className="transition hover:text-white">
                About
              </a>

              <a href="#how-it-works" className="transition hover:text-white">
                How It Works
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Get Involved</h3>

            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-green-200">
              <Link to="/roles" className="transition hover:text-white">
                Join Our Community
              </Link>

              <Link to="/login" className="transition hover:text-white">
                Sign In
              </Link>
            </div>
          </div>

        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center">
          <p className="text-xs leading-5 text-green-200">
            © {new Date().getFullYear()} CivicFoodRescue. Building stronger
            communities together.
          </p>
        </div>
      </footer>

    </main>
  )
}

export default Home
