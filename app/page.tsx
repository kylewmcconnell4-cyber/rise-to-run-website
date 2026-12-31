import Image from "next/image";
import { MobileNavigation } from "./mobile-navigation";
import { MotionCard, MotionLink, Reveal, RevealItem } from "./motion-effects";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Volunteer", href: "#volunteer" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Donate", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

const programs = [
  "Training Runs",
  "Running Gear",
  "Coaching & Training Programs",
  "Injury Prevention",
  "Mentorship",
  "Race Entry for Goal Races",
  "Community",
  "Stronger Together",
];

const supportOptions = [
  {
    title: "Running Shoes & Gear",
    text: "Receive access to quality running shoes and essential gear when available.",
  },
  {
    title: "Coaching & Training",
    text: "Personalized training guidance for runners of all experience levels.",
  },
  {
    title: "Mentorship",
    text: "Connect with experienced runners for encouragement and support.",
  },
  {
    title: "Race Opportunities",
    text: "Assistance with race registrations for goal races.",
  },
  {
    title: "Community",
    text: "Become part of an encouraging and inclusive running community.",
  },
  {
    title: "Growth",
    text: "Build confidence, improve your health, and reach your goals.",
  },
];

const leadership = [
  { name: "Dan McConnell", title: "President" },
  { name: "Vicky Sullivan", title: "Community Outreach" },
  { name: "Kyle McConnell", title: "Treasurer" },
  { name: "Betsy McConnell", title: "Treasurer" },
  { name: "Vic Agular", title: "Running Coach, Mentor" },
];

const donationAmounts = ["$50", "$100", "$150", "$400", "Custom Donation"];

const sponsors = [
  { name: "Rise Physical Therapy", image: "/rise-physical-therapy2.png" },
  { name: "Delaware Running Company", image: "/delaware-running-company.png" },
  { name: "First State Orthopaedics", image: "/first-state-orthopedics.png" },
  { name: "CSP Family Foundation" },
];

const applicationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSemERtfz0VDwLvZO0lFYOW8tm-5Lazsmmoirfc9x1fINkdm4g/viewform";

export default function Home() {
  return (
    <main id="home" className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2 rounded-md"
            aria-label="Rise to Run homepage"
          >
            <Image
              src="/rise-to-run-logo.png"
              alt="Rise to Run logo"
              width={180}
              height={180}
              className="h-11 w-11 object-contain sm:h-14 sm:w-14"
            />
            <span className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-950 sm:text-base sm:tracking-[0.18em]">
              Rise to Run
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden flex-1 items-center justify-center gap-3 text-sm font-medium text-slate-700 xl:flex 2xl:gap-6"
          >
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-1 py-3 transition-colors hover:text-emerald-800 focus-visible:text-emerald-800"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <MobileNavigation />
            <MotionLink
              href="#donate"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:px-5"
            >
              Donate
            </MotionLink>
          </div>
        </div>
      </header>

      <section className="dark-surface relative isolate min-h-[680px] overflow-hidden bg-[#0b1f3a] text-white sm:min-h-[740px]">
        <Image
          src="/milk-run.png"
          alt="People participating in a community running event"
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="object-cover object-[58%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0b1f3a]/95 via-[#0b1f3a]/75 to-[#0b1f3a]/25"
        />
        <div className="relative mx-auto flex min-h-[680px] max-w-[90rem] items-end px-6 pb-16 pt-24 sm:min-h-[740px] sm:px-10 sm:pb-20 lg:items-center lg:px-16">
          <Reveal className="w-full max-w-5xl" hero>
            <RevealItem>
              <p className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200 sm:text-sm">
                <span aria-hidden="true" className="h-px w-8 bg-emerald-300" />
                Equity in movement
              </p>
            </RevealItem>
            <RevealItem>
              <h1 className="max-w-5xl font-display text-[3.75rem] font-medium leading-[0.9] tracking-[-0.035em] text-white sm:text-7xl lg:text-[6.5rem] xl:text-[7.5rem]">
                Removing barriers.
                <br />
                Creating opportunity.
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="mt-7 max-w-2xl text-base leading-7 text-slate-100 sm:mt-8 sm:text-xl sm:leading-8">
                Helping remove barriers to running by connecting individuals
                with gear, coaching, mentorship, community, and race
                opportunities.
              </p>
            </RevealItem>
            <RevealItem className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <MotionLink
                href="#donate"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-700 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                Donate
              </MotionLink>
              <MotionLink
                href="#volunteer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/70 bg-white/10 px-7 py-3 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0b1f3a]"
              >
                Get involved
              </MotionLink>
              <MotionLink
                href={applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full px-4 py-3 text-base font-semibold text-white underline decoration-white/60 underline-offset-4 transition-colors hover:text-emerald-200 hover:decoration-emerald-200"
              >
                Apply for support
              </MotionLink>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-slate-50 py-20 sm:py-28 lg:py-36">
        <Reveal className="mx-auto grid max-w-7xl gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <RevealItem className="lg:col-span-5">
            <h2 className="mt-5 font-display text-5xl font-medium leading-[0.96] tracking-tight text-[#0b1f3a] sm:text-6xl lg:text-7xl">
              More Than Running
            </h2>
          </RevealItem>
          <RevealItem className="space-y-6 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8 lg:col-span-6 lg:col-start-7">
            <p>
              At Rise to Run, we believe no one should have to face life&apos;s
              challenges alone. Through a supportive running community, we
              strive to create a place where individuals can build confidence,
              develop meaningful connections, and discover the positive impact
              that movement can have on their lives.
            </p>
            <p>
              Whether someone is navigating personal obstacles, mental health
              challenges, recovery from addiction, financial barriers, or
              simply looking for encouragement and belonging, Rise to Run is
              committed to fostering an environment where everyone is welcomed,
              supported, and empowered to move forward—one step at a time.
            </p>
            <div className="border-l-2 border-emerald-700 py-1 pl-5">
              <p className="font-medium text-[#0b1f3a]">
                A welcoming path to running for all ages and abilities.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Rise to Run exists to help young people and families access the
                tools, confidence, and support needed to participate in running
                with dignity and joy.
              </p>
            </div>
            <p>
              We focus on removing practical barriers such as equipment,
              coaching, entry fees, and transportation so more people can
              experience the benefits of movement.
            </p>
          </RevealItem>
        </Reveal>
      </section>

      <section id="programs" className="scroll-mt-24 py-20 sm:py-28 lg:py-32">
        <Reveal className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-8">
          <RevealItem className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-800 sm:text-sm">
              Apply for support
            </p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[0.96] tracking-tight text-[#0b1f3a] sm:text-6xl lg:text-7xl">
              Running should be for everyone.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              Rise to Run helps remove barriers to running by connecting
              individuals with running gear, proper shoe fitting, coaching,
              mentorship, training opportunities, race entries, and a
              supportive community.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              If you or someone you know could benefit from these resources,
              we&apos;d love to hear your story.
            </p>
          </RevealItem>

          <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <RevealItem className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-slate-200 sm:min-h-[480px]">
                <Image
                  src="/milk-run.png"
                  alt="Rise to Run community running image"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover object-[58%_center]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0b1f3a]/75 via-transparent to-transparent"
                />
                <p className="absolute bottom-6 left-6 right-6 max-w-sm text-2xl font-medium leading-tight text-white sm:bottom-8 sm:left-8 sm:text-3xl">
                  Gear, guidance, and community—one step at a time.
                </p>
              </RevealItem>
            </Reveal>

            <Reveal className="grid content-start gap-0 divide-y divide-slate-200 lg:col-span-7">
              {supportOptions.map((item, index) => (
                <RevealItem key={item.title}>
                  <MotionCard className="group grid gap-2 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-6">
                    <span className="pt-1 text-xs font-semibold tracking-[0.16em] text-emerald-800">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#0b1f3a] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base leading-7 text-slate-600">
                        {item.text}
                      </p>
                      <a
                        href={applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-800 transition-colors group-hover:text-emerald-700"
                      >
                        Apply for support
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </MotionCard>
                </RevealItem>
              ))}
            </Reveal>
          </div>

          <Reveal className="mt-12 border-t border-slate-200 pt-8 sm:mt-16">
            <RevealItem>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                Support can include
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {programs.map((program) => (
                  <li
                    key={program}
                    className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700"
                  >
                    {program}
                  </li>
                ))}
              </ul>
            </RevealItem>
            <RevealItem className="mt-8 grid gap-6 rounded-2xl bg-emerald-50 p-6 sm:p-8 lg:grid-cols-[0.65fr_1fr] lg:items-center">
              <h3 className="font-display text-4xl font-semibold leading-none text-[#0b1f3a] sm:text-5xl">
                Who should apply?
              </h3>
              <ul className="grid gap-x-8 gap-y-2 text-base leading-7 text-slate-700 sm:grid-cols-2">
                <li>New runners</li>
                <li>Youth runners</li>
                <li>Individuals facing financial barriers</li>
                <li>
                  Anyone looking for support, mentorship, or access to running
                  opportunities
                </li>
              </ul>
            </RevealItem>
            <RevealItem className="mt-8">
              <MotionLink
                href={applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-emerald-700 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-emerald-800 sm:w-auto"
              >
                Apply for support
              </MotionLink>
            </RevealItem>
          </Reveal>
        </Reveal>
      </section>

      <section id="volunteer" className="scroll-mt-24 bg-slate-50 py-20 sm:py-28">
        <Reveal className="mx-auto grid max-w-7xl gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <RevealItem className="lg:col-span-4">
            <h2 className="mt-5 font-display text-5xl font-medium leading-[0.96] tracking-tight text-[#0b1f3a] sm:text-6xl">
              Leadership
            </h2>
          </RevealItem>
          <RevealItem className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {leadership.map((person) => (
              <MotionCard
                key={person.name}
                className="min-h-32 bg-white p-6 sm:p-7"
              >
                <h3 className="text-lg font-semibold text-[#0b1f3a]">
                  {person.name}
                </h3>
                <p className="mt-2 text-base leading-6 text-slate-600">
                  {person.title}
                </p>
              </MotionCard>
            ))}
          </RevealItem>
        </Reveal>
      </section>

      <section
        id="donate"
        className="dark-surface scroll-mt-24 bg-[#0b1f3a] py-20 text-white sm:py-28 lg:py-32"
      >
        <Reveal className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-8">
          <RevealItem className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200 sm:text-sm">
              Your support
            </p>
            <h2 className="mt-5 font-display text-6xl font-medium leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
              Every dollar helps.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
              Your support helps make running more accessible for kids and
              families.
            </p>
          </RevealItem>

          <RevealItem className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/20 md:grid-cols-2">
            <MotionCard className="bg-[#102b4d] p-7 sm:p-10">
              <p className="font-display text-6xl leading-none text-emerald-200 sm:text-7xl">
                $150
              </p>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                A gift of $150 provides shoes, fitting, and a race entry for one
                kid.
              </p>
            </MotionCard>
            <MotionCard className="bg-[#102b4d] p-7 sm:p-10">
              <p className="font-display text-6xl leading-none text-emerald-200 sm:text-7xl">
                $400
              </p>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                A donation of $400 provides shoes, fitting, race entries, and
                training support for an entire family.
              </p>
            </MotionCard>
          </RevealItem>

          <RevealItem className="mt-8 flex flex-wrap gap-3">
            {donationAmounts.map((amount) => (
              <MotionLink
                key={amount}
                href="#contact"
                className={`inline-flex min-h-12 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                  amount === "$150"
                    ? "bg-emerald-700 text-white hover:bg-emerald-800"
                    : "border border-white/40 bg-white/5 text-white hover:border-white hover:bg-white/15"
                }`}
              >
                {amount}
              </MotionLink>
            ))}
          </RevealItem>

          <RevealItem className="mt-10 max-w-2xl border-t border-white/20 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Payment options
            </p>
            <p className="mt-3 text-base leading-7 text-slate-200 sm:text-lg">
              Reserve space for Zeffy, Stripe, or PayPal.
            </p>
          </RevealItem>
        </Reveal>
      </section>

      <section id="sponsors" className="scroll-mt-24 py-20 sm:py-28">
        <Reveal className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-8">
          <RevealItem className="max-w-3xl">
            <h2 className="mt-5 font-display text-5xl font-medium leading-[0.96] tracking-tight text-[#0b1f3a] sm:text-6xl lg:text-7xl">
              Our Sponsors
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              Thank you to all of our sponsors.
            </p>
          </RevealItem>

          <RevealItem className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {sponsors.map((sponsor) => (
              <MotionCard
                key={sponsor.name}
                className="flex min-h-36 items-center justify-center rounded-2xl border border-slate-200 bg-white p-7 sm:min-h-40"
              >
                {sponsor.image ? (
                  <div className="relative h-20 w-full max-w-[280px]">
                    <Image
                      src={sponsor.image}
                      alt={sponsor.name}
                      fill
                      sizes="(max-width: 639px) 80vw, (max-width: 1023px) 40vw, 22vw"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <span className="max-w-[13rem] text-center text-xl font-semibold tracking-tight text-[#0b1f3a] sm:text-2xl">
                    {sponsor.name}
                  </span>
                )}
              </MotionCard>
            ))}
          </RevealItem>

          <RevealItem className="mt-12 grid gap-6 rounded-3xl bg-slate-50 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
            <div>
              <h3 className="font-display text-4xl font-semibold leading-none text-[#0b1f3a] sm:text-5xl">
                Interested in partnering with Rise to Run?
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                We&apos;re looking for businesses and organizations that believe
                everyone deserves the opportunity to run. Your support helps
                provide shoes, race entries, coaching, mentorship, and running
                gear.
              </p>
            </div>
            <MotionLink
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Email us to become a sponsor
            </MotionLink>
          </RevealItem>
        </Reveal>
      </section>

      <footer id="contact" className="dark-surface scroll-mt-24 bg-[#0b1f3a] text-white">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16 lg:px-8">
          <div className="grid gap-10 border-b border-white/20 pb-10 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <a
                href="#home"
                className="inline-flex rounded-md font-display text-4xl font-semibold leading-none text-white"
              >
                Rise to Run
              </a>
              <a
                className="mt-4 inline-flex min-h-11 items-center text-base text-slate-200 transition-colors hover:text-white"
                href="mailto:info@risetorun.net"
              >
                info@risetorun.net
              </a>
            </div>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-4 md:grid-cols-2">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-slate-200 transition-colors hover:text-emerald-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-sm leading-6 text-slate-300">
              Removing barriers. Creating opportunity.
            </p>
            <MotionLink
              href="#donate"
              className="inline-flex min-h-12 items-center justify-center self-start rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 sm:self-auto"
            >
              Donate
            </MotionLink>
          </div>
        </div>
      </footer>
    </main>
  );
}
