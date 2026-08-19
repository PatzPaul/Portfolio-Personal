import { useEffect, useRef, useState } from "react";

// Once true, stays true — avoids remounting a GLTF scene every time the
// user scrolls a section in and out of view.
const useInView = (options) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView || !ref.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
    }, options);

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [inView, options]);

  return [ref, inView];
};

export default useInView;
