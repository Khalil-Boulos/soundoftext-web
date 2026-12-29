import { useSounds } from '../lib/useSounds';
import { useVoices } from '../lib/useVoices';
import Banner from './Banner';
import SoundsForm from './SoundsForm';
import SoundsList from './SoundsList';

export default function SoundsApp() {
  const voices = useVoices();
  const { sounds, add, retry, fail, remove } = useSounds();

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Banner />
          <h1>Hear any text out loud</h1>
          <p className="hero__lead">
            Pick a language, then play it or download the MP3.
          </p>
          <SoundsForm voices={voices} onSubmit={add} />
        </div>
      </section>
      <SoundsList
        sounds={sounds}
        voices={voices}
        onRetry={retry}
        onRemove={remove}
        onFail={fail}
      />
    </>
  );
}
