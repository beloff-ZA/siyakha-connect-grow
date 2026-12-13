import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteSEO from "@/components/site/SiteSEO";
import { enquiryHref } from "@/lib/leadForm";

const BASE = "/media/directors-desk";

// Alt text describes the scene only; no names or places are inferred.
const GALLERY = [
  { file: "directors-desk-2.webp", width: 665, height: 878, alt: "Two men standing side by side on a balcony with a glass railing, with a coastal city and the sea behind them." },
  { file: "directors-desk-1.webp", width: 197, height: 244, alt: "Two men in blue workwear standing in a vehicle workshop beside a white vehicle, with tools on the floor." },
  { file: "directors-desk-3.webp", width: 659, height: 878, alt: "Three people seated at an outdoor table in a garden courtyard with a fountain; one gives a thumbs-up." },
  { file: "directors-desk-4.webp", width: 1170, height: 878, alt: "Three men and a young child gathered on a paved driveway with camping chairs and food, with vehicles parked behind them." },
  { file: "directors-desk-5.webp", width: 659, height: 878, alt: "Selfie of a man in a cap and a woman in a patterned top outdoors, with flagpoles and palm trees behind them." },
  { file: "directors-desk-6.webp", width: 1170, height: 878, alt: "Three men smiling close together at a restaurant counter, with a kitchen behind them." },
  { file: "directors-desk-7-and-8.webp", width: 1912, height: 535, alt: "Two side-by-side photographs of three men seated in a moving vehicle; one looks at the camera while the other two rest with their eyes closed." },
  { file: "directors-desk-9.webp", width: 1560, height: 878, alt: "Four people posing in an airport departures hall: a woman seated in a wheelchair in front, with two men and a woman standing behind her." },
  { file: "directors-desk-10.webp", width: 1560, height: 878, alt: "Selfie of two men smiling in a hardware store aisle; one wears a cream hat." },
  { file: "directors-desk-11.webp", width: 659, height: 878, alt: "A man and a woman holding hands on a paved walkway beside a river, with trees behind them." },
  { file: "directors-desk-12.webp", width: 659, height: 878, alt: "Three people standing together between two parked white cars on a paved driveway after dark." },
  { file: "directors-desk-13.webp", width: 659, height: 878, alt: "Two men talking beside a weighted sled in a gym, with other people exercising in the background." },
  { file: "directors-desk-14.webp", width: 916, height: 711, alt: "Selfie of four people smiling in the sunshine in front of a waterfall." },
  { file: "directors-desk-15.webp", width: 683, height: 878, alt: "A man and a woman seated close together in a narrow boat on a canal lined with old buildings." },
  { file: "directors-desk-16.webp", width: 659, height: 878, alt: "A group of adults and children seated around a long wooden restaurant table with food and drinks, smiling at the camera." },
  { file: "directors-desk-17.webp", width: 170, height: 227, alt: "Another view of the same group seated around the long wooden restaurant table." },
  { file: "directors-desk-18.webp", width: 494, height: 878, alt: "Selfie of two smiling men in white polo shirts seated indoors; one holds a round white wireless access point." },
];

const P = "mt-6 text-[17px] md:text-lg leading-[1.75] text-foreground/85";
const H2 = "mt-14 font-display text-3xl md:text-4xl tracking-[-0.02em] leading-tight text-foreground";

const DirectorsDesk = () => (
  <div className="min-h-screen bg-background">
    <SiteSEO
      title="Siyakha ’27: Back to Basics | Siyakha Director’s Desk"
      description="A year-end letter from Nikita Jacobs, Director of Siyakha Technology Solutions: gratitude for 2026 and where Siyakha is headed in 2027."
      path="/directors-desk"
    />
    <Header />
    <main>
      <article>
        <header className="border-b border-foreground/10">
          <div className="container mx-auto px-5 sm:px-6 lg:px-10 pt-14 pb-10 md:pt-20 md:pb-14 max-w-3xl">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-foreground/60 hover:text-foreground mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back home
            </Link>
            <p className="text-[11px] uppercase tracking-[0.28em] text-foreground/60">Siyakha Director’s Desk</p>
            <h1 className="mt-5 font-display font-light text-4xl sm:text-5xl md:text-6xl tracking-[-0.02em] leading-[1.05] text-foreground">
              Siyakha ’27: Back to Basics
            </h1>
            <p className="mt-6 text-sm text-foreground/60">
              <time dateTime="2026-12-13">13 December 2026</time>
            </p>
          </div>
        </header>

        <div className="container mx-auto px-5 sm:px-6 lg:px-10 py-12 md:py-16 max-w-3xl">
          <p className="text-[17px] md:text-lg text-foreground">
            <strong>Nikita Jacobs, Director of Siyakha Technology Solutions</strong>
          </p>

          <p className={`${P} mt-10`}>
            <strong>Lord, may Your will be done.</strong>
          </p>

          <blockquote className="mt-6 border-l-2 border-foreground pl-5 text-xl md:text-2xl font-display leading-snug text-foreground">
            “Your kingdom come, your will be done, on earth as it is in heaven.” (
            <a
              href="https://www.biblegateway.com/passage/?search=Matthew+6%3A10&version=NIV"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground/70"
            >
              Matthew 6:10, NIV
            </a>
            )
          </blockquote>

          <p className={P}>
            That’s how I want us to start 2027. We have plans for Siyakha, but before we get to any of them, I want to put God first and thank Him for carrying us through 2026.
          </p>
          <p className={P}>
            After years of loss and heartache, He kept my family safe and kept us standing. This year, there were moments when we saw the floor as a company too. I prayed, stayed focused and saw God carry me through things I couldn’t face on my own. A lot of that help came through people.
          </p>

          <h2 className={H2}>To the people who carried me</h2>

          <p className={P}>
            <strong>To my friends, my close circle:</strong> those of you who’ve been close enough know what low has been for me. You saw me in the middle of it, before there was anything to celebrate. You picked up the phone, prayed with me, told me the truth when I needed to hear it, and stayed close. Some of you started the year as strangers and ended it feeling like family. I won’t forget how you showed up for me.
          </p>
          <p className={P}>
            <strong>To my partner, my love:</strong> thank you for all you’ve done to support me through some of my darkest moments. You’re my best friend and the woman in my corner. You know what these years have asked of me, and you’ve stood beside me through them. So much of what people see me do has your love and support behind it. I see it, and I don’t take it for granted.
          </p>
          <p className={P}>
            <strong>To my big sister, Lee-Anne:</strong> thank you for always being one call away, and for reminding me of the days when we ran Siyakha with mattresses and plastic chairs. It’s easy to look at where we are now and forget what it took to get here. You never let me forget where we started, and I love you for that.
          </p>
          <p className={P}>
            To Brian and Uncle James, thank you for mentoring me through some of the hardest years of my life. To my mother and father, thank you for the rules you laid down in our home and for teaching us how to carry ourselves. And my father, my father. I could write a whole letter about him alone. A World Summit speaker, a legend and my hero.
          </p>
          <p className={P}>
            Uncle Dickson, thank you for helping me on my health journey. Aunty Pat, thank you for being my support system and for pushing me to start my own business when I could have stayed stuck. Rakesh, my brother and my friend, thank you for always backing me. To my cousins and my whole family, thank you for the love.
          </p>

          <p className={`${P} mt-10`}>
            <strong>Remembering my dad’s best friend</strong>
          </p>
          <p className={P}>
            This year we lost my dad’s best friend. Back in 2019, in the early days of Siyakha, he appointed me to work on cybersecurity projects for Eskom and Investec. We succeeded on some of those early projects, and I’ve never forgotten the man who trusted me enough to give me a start. To my dad, he was a best friend. To me, he was one of the people who opened a door when I was still building the company. I thank God for his life, and I’ll always be grateful for the chance he gave me.
          </p>

          <h2 className={H2}>The work and the people behind it</h2>

          <p className={P}>
            This year took us from campus connectivity and CCTV at Marist Brothers Linmeyer to network rollouts at Sun International, a network clean-up at Coricraft, Microsoft 365 and data recovery work in Edenvale, and projects for schools in Cape Town.
          </p>
          <p className={P}>
            I’m proud of that work. I’m just as proud of the things people don’t see: the calls taken when everyone’s tired, the plans made when the van breaks down, and the people who stay with a problem until it’s sorted. Without those people, there is no Siyakha.
          </p>
          <p className={P}>
            Masakhane Holomisa from Ndala and Bianca from Exmile, thank you for showing up for us. Greg from CompuCorner, you’ve been a brother to me as much as a friend. Nathan, you’re a legend. Thank you for helping us deliver projects at the schools we work with in Cape Town. <strong>Dawood and Mo at Capital Air, thank you for trusting us with your work.</strong>
          </p>
          <p className={P}>
            Reagan and Trinisha, thank you for your support. To the mechanics in Brits who saved us when the van broke down, thank you. Hienro, you turned that car into a beast. Lindani, Colleeen and Aphele, you know what the Sun project took. We’re grateful you stood with us through the stress. Steven, my Afrikaner friend, God bless you.
          </p>
          <p className={P}>
            To Marist Brothers Linmeyer, thank you for trusting us with your school. Mfundo, thank you. To Satio, I want you to know how much what you’ve done has meant to Siyakha. To Exmile, CompuCorner, Prince at 4ward, and all our suppliers and partners, thank you for helping us keep our word to our clients.
          </p>
          <p className={P}>
            And to my team: Eshlan, Michael, Kurt, Paballo, Tebogo, Benzo, Shanique, Melvine, Tumelo, Terry, Grant, Hully, Mr Khan, my dev gents down in Cape Town, Kenny, and my second-in-command, Mr William himself, thank you. Martina, you incredible legend, thank you for everything you do behind the scenes. I could keep naming people and telling stories. What I want you to hear is that I see the work you do to serve and honour every client, and I’m grateful for it.
          </p>

          <h2 className={H2}>Siyakha ’27: Back to basics</h2>

          <p className={P}>
            In 2027, we’re asking three simple questions: <strong>How can technology and AI work for you? How can you protect your family online? And how can you get more done without making work more complicated?</strong>
          </p>
          <p className={P}>
            Sometimes the answer is helping a family recognise a scam before someone clicks. Sometimes it’s helping a business get more from the systems it already pays for, or taking repetitive admin off someone’s desk. That’s also why we’re building tools like <strong>Radar</strong>. Before we build anything, we want to know whose problem it solves and what it makes easier.
          </p>
          <p className={P}>
            I want Siyakha to be the technology partner you can trust to tell you what’s worth doing, what can wait, and what you don’t need to spend money on. I want us to put that same trust in our own people: give them a chance to learn on site, let them take responsibility, and back them as they grow into leaders. People did that for me when all we had were mattresses and plastic chairs. I want to do that for someone else.
          </p>
          <p className={P}>
            <strong>Siyakha ’27 is an invitation to join the conversation here at Siyakha Technology.</strong> Tell us what’s taking up too much of your time, what you want to protect, or what you wish your technology did better. That’s where we start.
          </p>
          <p className={P}>
            As we close out the year this week, we’ll keep light coverage in place for selected projects. To our clients, our team, our friends and our families: happy holidays. May God bless you and your families. May your tables stay full so we can keep helping to put food on other people’s tables too.
          </p>
          <p className={P}>We’ll be back ready to rock and roll. 🤘🏾</p>
          <p className={P}>
            <strong>Thank you, gents. Siyakha ’27!</strong>
          </p>

          <div className="mt-12">
            <Link
              to={enquiryHref()}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-foreground text-background px-6 py-3 text-[13px] font-medium uppercase tracking-[0.16em] hover:bg-foreground/85 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              Join the conversation <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <section aria-labelledby="desk-photos" className="border-t border-foreground/10">
          <div className="container mx-auto px-5 sm:px-6 lg:px-10 py-12 md:py-16 max-w-5xl">
            <h2 id="desk-photos" className="text-[11px] uppercase tracking-[0.28em] text-foreground/60 mb-8">
              Photographs
            </h2>
            <ul className="grid grid-cols-[repeat(auto-fill,112px)] gap-3">
              {GALLERY.map((g) => (
                <li key={g.file}>
                  <a
                    href={`${BASE}/${g.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View full-size photo: ${g.alt}`}
                    className="flex h-28 w-28 items-center justify-center bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
                  >
                    <img
                      src={`${BASE}/${g.file}`}
                      width={g.width}
                      height={g.height}
                      alt={g.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-full object-contain"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </main>
    <Footer />
  </div>
);

export default DirectorsDesk;
