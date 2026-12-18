import {renderHook} from '@testing-library/react';
import useIsMounted from './use-is-mounted';

describe('Hook: useIsMounted', () => {
  it('should return true while component is mounted', () => {
    const {result} = renderHook(() => useIsMounted());

    expect(result.current()).toBe(true);
  });

  it('should return false after unmount', () => {
    const {result, unmount} = renderHook(() => useIsMounted());
    const isMounted = result.current;
    unmount();

    expect(isMounted()).toBe(false);
  });

  it('should return the same function on rerender', () => {
    const {result, rerender} = renderHook(() => useIsMounted());
    const firstIsMounted = result.current;
    rerender();

    expect(result.current).toBe(firstIsMounted);
  });
});
