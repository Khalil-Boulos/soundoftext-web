import { useState } from 'react';
import { load, save } from '../lib/storage';

const NAME = 'HEARLING_REMINDER_2026';

export default function Banner() {
  const [dismissed, setDismissed] = useState(
    () => load('dismissedBanner', null) === NAME,
  );

  if (dismissed) return null;

  function dismiss() {
    save('dismissedBanner', NAME);
    setDismissed(true);
  }

  return (
    <aside className="banner" aria-label="Hearling">
      <p>
        Need more than 200 characters, or higher-quality voices? Try{' '}
        <a href="https://hearling.com" target="_blank" rel="noopener">
          Hearling
        </a>
        , from the same developer.
      </p>
      <button type="button" onClick={dismiss}>
        Dismiss
      </button>
    </aside>
  );
}
