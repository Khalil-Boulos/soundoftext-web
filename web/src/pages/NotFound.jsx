import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="band">
      <title>Page not found · Sound of Text</title>
      <div className="wrap prose">
        <h1>Page not found</h1>
        <p>
          There is nothing at this address. <Link to="/">Create a sound</Link>{' '}
          instead.
        </p>
      </div>
    </section>
  );
}
