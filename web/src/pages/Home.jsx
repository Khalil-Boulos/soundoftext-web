import SoundsApp from '../components/SoundsApp';

export default function Home() {
  return (
    <>
      <title>Sound of Text</title>
      <SoundsApp />

      <section id="about" className="band band--tint">
        <div className="wrap split">
          <h2>About</h2>
          <div className="prose">
            <p>
              Sound of Text creates MP3 audio files from text and allows you to
              download them or play them in the browser, using the{' '}
              <a href="https://en.wikipedia.org/wiki/Speech_synthesis">
                text to speech
              </a>{' '}
              engine from{' '}
              <a href="https://translate.google.com">Google Translate</a>.
            </p>
            <p>
              Originally, Sound of Text was just for myself so that I could
              attach sound to my flashcards in{' '}
              <a href="https://apps.ankiweb.net">Anki</a>. Now, thousands of
              people use this site for many different purposes.
            </p>
            <p>
              Feel free to contact me anytime, about anything: write to{' '}
              <a href="mailto:contact@soundoftext.com">
                contact@soundoftext.com
              </a>{' '}
              or find me on Twitter at{' '}
              <a href="https://twitter.com/SoundOfTextApp">@SoundOfTextApp</a>.
            </p>
          </div>
        </div>
      </section>

      <section id="contribute" className="band band--teal">
        <div className="wrap split">
          <h2>Contribute</h2>
          <div className="prose">
            <p>
              This website doesn't run for free, and I appreciate anything you
              do to help. Supporting me on Patreon is the best way to donate and
              to tell me what you want from the site.
            </p>
            <a className="button" href="https://www.patreon.com/florabtw">
              Become a patron
            </a>
          </div>
        </div>
      </section>

      <section id="learn" className="band">
        <div className="wrap split">
          <h2>Learning resources</h2>
          <div className="prose">
            <p>
              There are many online resources to help you learn a new language.
              These are a select few that I personally think are the most
              useful.
            </p>
            <h3>
              <a href="https://hearling.com">Hearling</a>
            </h3>
            <p>
              An improved version of Sound of Text, with high-quality voices,
              created by the same developer.
            </p>
            <h3>
              <a href="https://apps.ankiweb.net">Anki</a>
            </h3>
            <p>
              Create your own flashcard decks and study how and when you want on
              any device.
            </p>
            <p>
              <strong>If you would like to submit a site</strong>, or advertise
              your own, please email{' '}
              <a href="mailto:contact@soundoftext.com">
                contact@soundoftext.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
