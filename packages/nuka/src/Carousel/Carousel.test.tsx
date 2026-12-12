/** @jest-environment node */

import { renderToStaticMarkup } from 'react-dom/server';

import { Carousel } from './Carousel';

it('associates each titled carousel with its own heading', () => {
  const markup = renderToStaticMarkup(
    <>
      <Carousel id="first" title="First">
        <div>First slide</div>
      </Carousel>
      <Carousel id="second" title="Second">
        <div>Second slide</div>
      </Carousel>
      <Carousel id="untitled">
        <div>Third slide</div>
      </Carousel>
    </>,
  );

  const labels = Array.from(
    markup.matchAll(/aria-labelledby="([^"]+)"/g),
    ([, id]) => id,
  );
  const headings = Array.from(
    markup.matchAll(/<h3[^>]* id="([^"]+)"/g),
    ([, id]) => id,
  );

  expect(labels).toEqual(headings);
  expect(new Set(labels).size).toBe(2);
});
