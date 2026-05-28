import { useRef } from "react";

function useDebounce<T extends (...args: unknown[]) => void>(cb: T, delay: number) {
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  return function (...args: Parameters<T>) {
    if (timeoutId.current) {
      clearTimeout(timeoutId.current);
    }
    timeoutId.current = setTimeout(() => cb(...args), delay);
  };
}

export default useDebounce;