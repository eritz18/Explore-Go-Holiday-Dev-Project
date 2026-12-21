import { useEffect, useState } from 'react';
import { getCountdown } from '../utils/helpers';
export default function useCountdown() {
  const [c, setC] = useState(getCountdown());
  useEffect(() => {
    const id = setInterval(() => setC(getCountdown()), 1000);
    return () => clearInterval(id);
  }, []);
  return c;
}
