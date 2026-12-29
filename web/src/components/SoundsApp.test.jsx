import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import SoundsApp from './SoundsApp';

const MP3 = 'https://storage.test/abc.mp3';
const json = (body, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

let api;
let user;

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });

  api = {
    voices: () =>
      json([
        { code: 'en-US', name: 'English (US)' },
        { code: 'fr-FR', name: 'French' },
      ]),
    create: vi.fn(() => json({ success: true, id: 'abc' })),
    show: vi.fn(() => json({ status: 'Done', location: MP3 })),
  };

  vi.stubGlobal('fetch', (url, options = {}) => {
    if (url.endsWith('/voices')) return api.voices();
    if (options.method === 'POST') return api.create(JSON.parse(options.body));
    return api.show(url);
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const items = () => screen.queryAllByRole('button', { name: /^Remove/ });
const finish = (ms = 1100) => act(() => vi.advanceTimersByTimeAsync(ms));

async function create(text) {
  await user.click(screen.getByLabelText('Text'));
  await user.paste(text);
  await user.click(screen.getByRole('button', { name: /^Create/ }));
}

it('starts with no sounds', () => {
  render(<SoundsApp />);
  expect(screen.getByText(/Nothing here yet/)).toBeInTheDocument();
});

it('creates a sound that can be downloaded', async () => {
  render(<SoundsApp />);
  await create('Hello');
  await finish();

  expect(api.create).toHaveBeenCalledWith({
    engine: 'Google',
    data: { text: 'Hello', voice: 'en-US' },
  });
  expect(screen.getByRole('link', { name: 'Download Hello' })).toHaveAttribute(
    'href',
    MP3,
  );
});

it('submits with ctrl+enter', async () => {
  render(<SoundsApp />);
  await user.type(
    screen.getByLabelText('Text'),
    'Hi{Control>}{Enter}{/Control}',
  );
  expect(items()).toHaveLength(1);
});

it('creates one sound per line, in order, skipping blank lines', async () => {
  render(<SoundsApp />);
  await create('one\n\n  two  \nthree');

  expect(items().map((b) => b.getAttribute('aria-label'))).toEqual([
    'Remove one',
    'Remove two',
    'Remove three',
  ]);
});

it('does not repeat a sound that is already listed', async () => {
  render(<SoundsApp />);
  await create('Hello\nHello');
  await finish();
  await create('Hello');

  expect(items()).toHaveLength(1);
  expect(api.create).toHaveBeenCalledTimes(1);
});

it('explains text that cannot be sent, and keeps it', async () => {
  render(<SoundsApp />);
  await user.click(screen.getByRole('button', { name: 'Create sound' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Type something');

  await create('a'.repeat(201));
  expect(screen.getByRole('alert')).toHaveTextContent('201 characters');
  expect(screen.getByLabelText('Text')).toHaveValue('a'.repeat(201));
  expect(api.create).not.toHaveBeenCalled();
});

it('shows the message from the API and can retry', async () => {
  api.create.mockImplementationOnce(() =>
    json({ success: false, message: 'Unknown voice' }, 400),
  );
  render(<SoundsApp />);
  await create('Hello');
  await finish(0);
  expect(screen.getByText('Unknown voice')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Retry Hello' }));
  await finish();
  expect(
    screen.getByRole('link', { name: 'Download Hello' }),
  ).toBeInTheDocument();
});

it('gives up on a sound that stays pending', async () => {
  api.show.mockImplementation(() => json({ status: 'Pending' }));
  render(<SoundsApp />);
  await create('Hello');
  await finish(64000);

  expect(screen.getByText(/taking too long/)).toBeInTheDocument();
  expect(api.show).toHaveBeenCalledTimes(6);
});

it('stops asking about a sound that was removed', async () => {
  render(<SoundsApp />);
  await create('Hello');
  await user.click(screen.getByRole('button', { name: 'Remove Hello' }));
  await finish(5000);

  expect(items()).toHaveLength(0);
  expect(api.show).not.toHaveBeenCalled();
});

it('remembers sounds and the chosen voice between visits', async () => {
  const { unmount } = render(<SoundsApp />);
  await user.selectOptions(screen.getByLabelText('Voice'), 'fr-FR');
  await create('Bonjour');
  await finish();
  unmount();

  render(<SoundsApp />);
  expect(screen.getByLabelText('Voice')).toHaveValue('fr-FR');
  expect(
    screen.getByRole('link', { name: 'Download Bonjour' }),
  ).toBeInTheDocument();
});

it('still works when the voice list cannot be loaded', async () => {
  api.voices = () => Promise.reject(new TypeError('Failed to fetch'));
  render(<SoundsApp />);
  await create('Hello');
  await finish();

  expect(items()).toHaveLength(1);
  const options = within(screen.getByLabelText('Voice')).getAllByRole('option');
  expect(options.length).toBeGreaterThan(50);
});
