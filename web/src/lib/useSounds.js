import { useEffect, useRef, useState } from 'react';
import { createSound } from './api';
import { load, save } from './storage';

const STORAGE_KEY = 'sounds';
const MAX_SAVED = 100;

const idOf = ({ text, voice }) => `${voice}/${text}`;

function restore() {
  const saved = load(STORAGE_KEY, []);
  if (!Array.isArray(saved)) return [];

  return saved
    .filter((sound) => sound && sound.id && sound.text && sound.voice)
    .map((sound) =>
      sound.status === 'loading'
        ? {
            ...sound,
            status: 'error',
            message: 'The page closed before this finished.',
          }
        : sound,
    );
}

/** The list of sounds, newest first, kept in this browser between visits. */
export function useSounds() {
  const [sounds, setSounds] = useState(restore);
  const requests = useRef(new Map());

  useEffect(() => save(STORAGE_KEY, sounds.slice(0, MAX_SAVED)), [sounds]);

  useEffect(() => {
    const pending = requests.current;
    return () => pending.forEach((controller) => controller.abort());
  }, []);

  function update(id, changes) {
    setSounds((current) =>
      current.map((sound) =>
        sound.id === id ? { ...sound, ...changes } : sound,
      ),
    );
  }

  async function generate({ id, text, voice }) {
    const controller = new AbortController();
    requests.current.get(id)?.abort();
    requests.current.set(id, controller);

    try {
      const url = await createSound({ text, voice }, controller.signal);
      if (!controller.signal.aborted) update(id, { status: 'done', url });
    } catch (error) {
      if (!controller.signal.aborted) fail(id, error.message);
    } finally {
      if (requests.current.get(id) === controller) requests.current.delete(id);
    }
  }

  /** Asking for a sound that is already listed moves it to the top. */
  function add(texts, voice) {
    const existing = new Map(sounds.map((sound) => [sound.id, sound]));
    const added = new Map();

    for (const text of texts) {
      const id = idOf({ text, voice });
      const known = existing.get(id);
      const usable = known && known.status !== 'error';
      added.set(id, usable ? known : { id, text, voice, status: 'loading' });
      if (!usable && !requests.current.has(id)) generate({ id, text, voice });
    }

    setSounds((current) => [
      ...added.values(),
      ...current.filter((sound) => !added.has(sound.id)),
    ]);
  }

  function retry(sound) {
    update(sound.id, { status: 'loading', message: undefined, url: undefined });
    generate(sound);
  }

  function fail(id, message) {
    update(id, { status: 'error', message });
  }

  function remove(ids) {
    ids.forEach((id) => {
      requests.current.get(id)?.abort();
      requests.current.delete(id);
    });
    setSounds((current) => current.filter((sound) => !ids.includes(sound.id)));
  }

  return { sounds, add, retry, fail, remove };
}
