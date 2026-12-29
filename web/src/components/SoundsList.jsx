import { useState } from 'react';
import { usePlayer } from '../lib/usePlayer';

export default function SoundsList({
  sounds,
  voices,
  onRetry,
  onRemove,
  onFail,
}) {
  const [slow, setSlow] = useState(false);
  const player = usePlayer({
    slow,
    onError: (sound) =>
      onFail(sound.id, 'This could not be played. Retry to make it again.'),
  });

  const nameOf = (code) => voices.find((v) => v.code === code)?.name ?? code;

  function remove(ids) {
    if (ids.includes(player.playingId)) player.stop();
    onRemove(ids);
  }

  return (
    <section className="band" aria-labelledby="sounds-title">
      <div className="wrap">
        <div className="sounds__head">
          <h2 id="sounds-title">Your sounds</h2>
          {sounds.length > 0 && (
            <>
              <label className="check">
                <input
                  type="checkbox"
                  checked={slow}
                  onChange={(event) => {
                    player.stop();
                    setSlow(event.target.checked);
                  }}
                />
                Play slowly
              </label>
              <button
                type="button"
                className="quiet"
                onClick={() => remove(sounds.map(({ id }) => id))}
              >
                Clear all
              </button>
            </>
          )}
        </div>
        {sounds.length === 0 ? (
          <p className="empty">
            Nothing here yet. Sounds you create are listed here and remembered
            in this browser.
          </p>
        ) : (
          <ul className="sounds">
            {sounds.map((sound) => (
              <Sound
                key={sound.id}
                sound={sound}
                voiceName={nameOf(sound.voice)}
                playing={player.playingId === sound.id}
                onPlay={() => player.play(sound)}
                onStop={player.stop}
                onRetry={() => onRetry(sound)}
                onRemove={() => remove([sound.id])}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Sound({
  sound,
  voiceName,
  playing,
  onPlay,
  onStop,
  onRetry,
  onRemove,
}) {
  const { text, voice, status, message, url } = sound;

  return (
    <li className="sound" aria-busy={status === 'loading'}>
      <button
        type="button"
        className="play"
        disabled={status !== 'done'}
        onClick={playing ? onStop : onPlay}
        aria-label={`${playing ? 'Stop' : 'Play'} ${text}`}
      >
        {status === 'loading' ? (
          <span className="spinner" />
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={playing ? 'M6 6h12v12H6z' : 'M8 5l12 7-12 7z'} />
          </svg>
        )}
      </button>
      <div className="sound__body">
        <p className="sound__text" dir="auto" lang={voice}>
          {text}
        </p>
        <p className="sound__voice">{voiceName}</p>
        <p className="problem" role="status">
          {status === 'loading' && (
            <span className="hidden">Creating sound</span>
          )}
          {status === 'error' && message}
        </p>
      </div>
      <div className="sound__actions">
        {status === 'done' && (
          <a href={url} download aria-label={`Download ${text}`}>
            Download
          </a>
        )}
        {status === 'error' && (
          <button type="button" onClick={onRetry} aria-label={`Retry ${text}`}>
            Retry
          </button>
        )}
        <button
          type="button"
          className="quiet"
          onClick={onRemove}
          aria-label={`Remove ${text}`}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
