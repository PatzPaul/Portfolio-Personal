import { createElement, lazy, Suspense } from "react";

// Each 3D canvas is its own chunk, loaded only when rendered (keeps three.js out of the first paint).
const lazyCanvas = (loader) => {
  const Component = lazy(loader);
  return (props) =>
    createElement(Suspense, { fallback: null }, createElement(Component, props));
};

const EarthCanvas = lazyCanvas(() => import("./Earth"));
const ComputersCanvas = lazyCanvas(() => import("./Computers"));
const StarsCanvas = lazyCanvas(() => import("./Stars"));

export { EarthCanvas, ComputersCanvas, StarsCanvas };
