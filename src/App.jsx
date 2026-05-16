const navItems = ["Home", "Eco System", "About Us", "News", "Contacts", "Winners"];

const lotteryCards = Array.from({ length: 3 }, (_, index) => ({
  id: index + 1,
  amount: "103,000,000BTC",
  period: "Every Month",
  badge: "5/10",
  subtitle: "NFT's remaining",
  timer: [
    { label: "Hour", value: "24" },
    { label: "Min", value: "35" },
    { label: "Sec", value: "10" },
  ],
}));

const stakingTokensTop = [
  "Bitcoin",
  "ABBC",
  "XPA",
  "Amber",
  "Binace BUSD",
  "Etherium",
  "BitC",
];

const stakingTokensBottom = [
  "Monetha",
  "Blockport",
  "Bibox",
  "Bluzelle",
  "KUCOIN",
  "TRX",
  "All Sports",
];

const rewardCards = [
  {
    title: "Buy your lucky block NFT",
    text: "Join our decentralized community and take part in shaping the future of our project. As a member of our DAO,",
    action: "View Competitions",
    variant: "stack",
  },
  {
    title: "Earn crypto rewards",
    text: "Join our decentralized community and take part in shaping the future of our project. As a member of our DAO,",
    action: "View All",
    variant: "diamond",
  },
  {
    title: "Win prizes",
    text: "Join our decentralized community and take part in shaping the future of our project. As a member of our DAO,",
    action: "View All",
    variant: "crown",
  },
];

const footerDocs = ["FAQs", "White paper", "Rewards"];

function App() {
  return (
    <div className="landing-page">
      <div className="page-border page-border-left" />
      <div className="page-border page-border-right" />

      {/* <main className="hero-shell"> */}
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Alihassan UX">
          <span className="brand-main">ALIHASSAN</span>
          <span className="brand-accent">UX</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item, index) => (
            <a
              key={item}
              className={index === 0 ? "is-active" : ""}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {item}
            </a>
          ))}
        </nav>

        <button className="launch-button" type="button">
          <span>Launch App </span>
          <span className="launch-icon" aria-hidden="true">
            →
          </span>
        </button>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <h1>Embrace the Crypto Revolution</h1>
          <p>Power your Future with Blockchian</p>

          <button className="learn-button" type="button">
            Learn More
          </button>
        </div>

        <div className="hero-art">
          <img src="dist\assets\images\Group 15.png" alt="img1" ></img>
        </div>

      </section>
      <div className="slider-dots" aria-hidden="true">
        <span className="is-active" />
        <span />
        <span />
        <span />
        <span />
      </div>



      <section className="lottery-section" id="eco-system">
        <div className="section-copy">
          <h2>Lottery</h2>
          <p>Experience the thrill of winning crypto prizes with our cutting-edge
            lottery platform. Participate in our transparent and provably fair
            crypto lotteries.
          </p>
        </div>

        <div className="lottery-grid">
          {lotteryCards.map((card) => (
            <article className="lottery-card" key={card.id}>
              <div className="lottery-card-top">
                <div className="lottery-brand" aria-label="Alihassan UX">
                  <span className="lottery-brand-main">ALIHASSAN</span>
                  <span className="lottery-brand-accent">UX</span>
                </div>

                <div className="lottery-card-badge">
                  <span className="lottery-badge-circle">{card.badge}</span>
                  <span className="lottery-badge-text">{card.subtitle}</span>
                </div>
              </div>

              <div className="lottery-card-body">
                <p className="lottery-period">{card.period}</p>
                <h3>{card.amount}</h3>

                <div className="lottery-timer">
                  {card.timer.map((item, timerIndex) => (
                    <div className="timer-unit-wrap" key={item.label}>
                      <div className="timer-unit">
                        <span className="timer-label">{item.label}</span>
                        <span className="timer-box">{item.value}</span>
                      </div>
                      {timerIndex < card.timer.length - 1 ? (
                        <span className="timer-separator" aria-hidden="true">
                          :
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lottery-actions">
                <button className="lottery-button lottery-button-light" type="button">
                  Prizes
                </button>
                <button className="lottery-button lottery-button-warm" type="button">
                  Buy Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </section >

      <section className="staking-section" id="about-us">
        <div className="staking-hero">

          <div className="staking-art">
            <img src="dist\assets\images\staking.png" alt="img1" ></img>
          </div>

          <div className="staking-copy">
            <h2>Staking</h2>
            <p>
              Maximize the potential of your cryptocurrencies by staking them on
              our secure and reliable platform.
            </p>

            <button className="learn-button staking-button" type="button">
              <span>Learn more</span>
              <span className="staking-arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>

      </section>
      <div className="token-strip-wrap">
        <div className="token-strip token-strip-top">
          {stakingTokensTop.map((token) => (
            <div className="token-pill" key={token}>
              <span className={`token-icon ${token.toLowerCase().replace(/\s+/g, "-")}`}>
                {token[0]}
              </span>
              <span>{token}</span>
            </div>
          ))}
        </div>

        <div className="token-strip token-strip-bottom">
          {stakingTokensBottom.map((token) => (
            <div className="token-pill" key={token}>
              <span className={`token-icon ${token.toLowerCase().replace(/\s+/g, "-")}`}>
                {token[0]}
              </span>
              <span>{token}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="dao-section" id="news">
        <div className="dao-copy">
          <h2>DAO</h2>
          <p>
            Join our decentralized community and take part in shaping the future
            of our project.
          </p>

          <button className="learn-button dao-button" type="button">
            <span>Learn more</span>
            <span className="staking-arrow" aria-hidden="true">
              &#8594;
            </span>
          </button>
        </div>

        <div className="dao-art">
          <img src="dist\assets\images\DAO.png" alt="img1" ></img>
        </div>
      </section>

      <section className="launchpad-section" id="contacts">
        <div className="launchpad-art">
          <img src="dist\assets\images\launch.png" alt="img1" ></img>
        </div>

        <div className="launchpad-copy">
          <h2>Launchpad</h2>
          <p>
            Discover the next big thing in the blockchain world through our
            exclusive launchpad platform.
          </p>

          <button className="learn-button launchpad-button" type="button">
            <span>Learn more</span>
            <span className="staking-arrow" aria-hidden="true">
              &#8594;
            </span>
          </button>
        </div>
      </section>

      <section className="earn-section" id="winners">
        <div className="earn-copy">
          <h2>Learn to Earn</h2>
          <p>
            Unleash your potential in the crypto space with our Learn to Earn
            program.
          </p>

          <button className="learn-button earn-button" type="button">
            <span>Learn more</span>
            <span className="staking-arrow" aria-hidden="true">
              &#8594;
            </span>
          </button>
        </div>
        <div className="earn-art">
          <img src="dist\assets\images\earn.png" alt="img1" ></img>
        </div>
      </section>

      <section className="seed-section">

        <div className="seed-art">
          <img src="dist\assets\images\seed.png" alt="img1" ></img>
        </div>

        <div className="seed-copy">
          <h2>Seed Funding</h2>
          <p>
            Are you a promising blockchain project in need of seed funding? Look
            no further.
          </p>

          <button className="learn-button seed-button" type="button">
            <span>Learn more</span>
            <span className="staking-arrow" aria-hidden="true">
              &#8594;
            </span>
          </button>
        </div>
      </section>


      <section className="rewards-section">
        <div className="rewards-grid">
          {rewardCards.map((card) => (
            <article className="reward-card" key={card.title}>
              <div className={`reward-icon reward-icon-${card.variant}`} aria-hidden="true">
                <span />
                {card.variant === "stack" ? <span /> : null}
                {card.variant === "stack" ? <span /> : null}
              </div>

              <h3>{card.title}</h3>
              <p>{card.text}</p>

              <a className="reward-link" href="#home">
                <span>{card.action}</span>
                <span aria-hidden="true">&#8594;</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="Alihassan UX">
          <span className="brand-main">ALIHASSAN</span>
          <span className="brand-accent">UX</span>
        </a>

        <div className="footer-grid">
          <section className="footer-block">
            <h3>Business Address</h3>
            <p>1590 Peyton Radial,1590 Peyton Radial, Oregon, 47173</p>

            <h3>Email</h3>
            <p>hello@beechain.io</p>
            <p>contact@blockchain.io</p>

            <p className="footer-copy">© 2024 alihassanux, All Rights Reserved</p>
          </section>

          <section className="footer-block footer-docs">
            <h3>Docs</h3>
            <nav aria-label="Footer docs">
              {footerDocs.map((item) => (
                <a key={item} href="#home">
                  {item}
                </a>
              ))}
            </nav>
          </section>

          <section className="footer-block footer-newsletter">
            <h3>News Letter</h3>
            <p>
              Blockchain, the world&apos;s leading bitcoin operator, makes it so
              flippin&apos; easy to buy and sell bitcoin via cash, card, or bank
              transfer.
            </p>
            <p>
              Sign up to get the latest in Bee chain news, discounts, and more.
            </p>

            <form className="newsletter-form">
              <input type="email" placeholder="Email Address" aria-label="Email Address" />
              <button type="submit" aria-label="Submit newsletter">
                &#8594;
              </button>
            </form>
          </section>
        </div>
      </footer>


      {/* </main> */}
    </div >
  );
}

export default App;