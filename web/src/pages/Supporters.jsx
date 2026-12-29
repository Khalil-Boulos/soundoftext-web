const patrons = [
  {
    name: 'Darasimi Makinde',
    image: 'https://c8.patreon.com/2/200/753535',
  },
  {
    name: 'Edward Kylle Aquias',
    image:
      'https://c10.patreonusercontent.com/3/eyJ3IjoyMDB9/patreon-media/p/user/16155036/88df8e1b682149d9948698a30c4bf93e/1?token-time=2145916800&token-hash=S7uQZ4XkqSOL8utxt5Cdf1qTi0ANZrl-0TIbOpOyWJM%3D',
  },
  {
    name: 'Masaaki Hagino',
    image: 'https://c8.patreon.com/2/200/12606563',
  },
  {
    name: 'Penguin Spheniscidae',
    image: 'https://c8.patreon.com/2/200/15942084',
  },
];

export default function Supporters() {
  return (
    <section className="band">
      <title>Supporters · Sound of Text</title>
      <div className="wrap prose">
        <h1>The lovely list of prominent patrons</h1>
        <p>
          Thanks to all the supporters! If you would like to see your name here,
          donate $3 or more via{' '}
          <a href="https://patreon.com/florabtw">Patreon</a>.
        </p>
        <ul className="supporters">
          {patrons.map(({ name, image, adText, adLink }) => (
            <li key={name}>
              <img src={image} alt="" width="48" height="48" loading="lazy" />
              <div>
                <strong>{name}</strong>
                {adText && (
                  <p>
                    wants to advertise their <a href={adLink}>{adText}</a>.
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
