import { expect, it } from 'vitest';
import { getListenOptions } from './listen-options';

it.each(['invalid', '-1', '1.5', '65536'])(
  'rejects invalid port %s',
  (PORT) => {
    expect(() => getListenOptions({ PORT })).toThrow(
      new RangeError('PORT must be an integer from 0 to 65535.'),
    );
  },
);

it('allows port zero for an operating-system-assigned port', () => {
  expect(getListenOptions({ PORT: '0' }).port).toBe(0);
});
