// What each feature looks like on the sample page. Add a feature to domain/catalog.ts,
// then give it a drawing here under the same id.
import type { CSSProperties, ReactNode } from 'react';

const swatch = (from: string, to: string) => ({ '--a': from, '--b': to }) as CSSProperties;

const photos = [
  ['#6a3df0', '#c9b8ff'],
  ['#ffb59e', '#e9dcff'],
  ['#130e38', '#6a3df0'],
  ['#c9b8ff', '#ffb59e'],
  ['#2a1784', '#a98cff'],
  ['#e4d9ff', '#8b67ff'],
];
const products = [
  { name: 'Item A', colors: ['#a98cff', '#e4d9ff'] },
  { name: 'Item B', colors: ['#ffb59e', '#ffe3d8'] },
  { name: 'Item C', colors: ['#2a1784', '#8b67ff'] },
];
const jobs = [
  { id: '104', time: '10:00', status: 'Done' },
  { id: '105', time: '11:30', status: 'In progress' },
  { id: '106', time: '14:00', status: 'Waiting' },
];
const FIRST_DAY = 8;
const takenDays = [10, 11, 17, 21];
const chosenDay = 16;
const days = Array.from({ length: 21 }, (_, i) => FIRST_DAY + i);
const sales = [42, 58, 36, 70, 100, 82];

const dayClass = (day: number) => (takenDays.includes(day) ? 'no' : day === chosenDay ? 'me' : '');

function Photos() {
  return (
    <div className="tiles">
      {photos.map(([from, to]) => (
        <s key={from + to} style={swatch(from, to)} />
      ))}
    </div>
  );
}

function Calendar() {
  return (
    <div className="days">
      {days.map((day) => (
        <u key={day} className={dayClass(day)}>
          {day}
        </u>
      ))}
    </div>
  );
}

function Chat() {
  return (
    <>
      <div className="bub">Hi, are you free on the 16th?</div>
      <div className="bub">Yes. Is 11:30 fine?</div>
    </>
  );
}

function Products() {
  return (
    <div className="pr">
      {products.map(({ name, colors }) => (
        <div key={name}>
          <s style={swatch(colors[0], colors[1])} />
          {name}
          <br />
          <b>Add to cart</b>
        </div>
      ))}
    </div>
  );
}

function Payment() {
  return (
    <>
      <div className="opt">
        <i>Bank</i>
        <i>Card</i>
        <i>E-wallet</i>
      </div>
      <span className="pb full">Pay now</span>
    </>
  );
}

function Jobs() {
  return jobs.map(({ id, time, status }) => (
    <div className="tr" key={id}>
      <span>Booking {id}</span>
      <span>{time}</span>
      <i>{status}</i>
    </div>
  ));
}

function Chart() {
  return (
    <div className="ch">
      {sales.map((percent) => (
        <s key={percent} style={{ height: `${percent}%` }} />
      ))}
    </div>
  );
}

function SearchResult({ business }: { business: string }) {
  return (
    <div className="res">
      <b>{business}</b>
      Opening hours, prices and directions
      <span className="bar" style={{ width: '80%' }} />
    </div>
  );
}

type Card = { id: string; title: string; className?: string; draw: (business: string) => ReactNode };

/** Cards in the order they appear on the page. */
export const cards: Card[] = [
  { id: 'dash', title: 'Today’s jobs', className: 'd w', draw: () => <Jobs /> },
  { id: 'book', title: 'Pick a date', draw: () => <Calendar /> },
  { id: 'wa', title: 'Ask on WhatsApp', draw: () => <Chat /> },
  { id: 'photo', title: 'Our work', draw: () => <Photos /> },
  { id: 'shop', title: 'Products', draw: () => <Products /> },
  { id: 'pay', title: 'Pay your deposit', draw: () => <Payment /> },
  { id: 'report', title: 'Sales this week', draw: () => <Chart /> },
  { id: 'seo', title: 'Found on search', draw: (business) => <SearchResult business={business} /> },
];
