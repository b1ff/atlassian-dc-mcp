import { encodePathSegment } from '../encode-path-segment.js';

describe('encodePathSegment', () => {
  it('encodes URI delimiters within a single segment', () => {
    expect(encodePathSegment('a/b?#&=c')).toBe('a%2Fb%3F%23%26%3Dc');
  });

  it.each(['.', '..'])('rejects a dot segment (%s)', (segment) => {
    expect(() => encodePathSegment(segment)).toThrow('URL path segments');
  });
});
