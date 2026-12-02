import React, { Component, Suspense, lazy, useEffect, useState } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

const supportsWebGL = () => {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
};

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {}

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const Spinner = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="w-16 h-16 border-2 border-[#4F46E5] border-t-transparent rounded-full animate-spin" />
  </div>
);

const SplineScene = ({ scene, minWidth = 1024 }) => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setEnabled(query.matches && supportsWebGL());
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [minWidth]);

  if (!enabled) return null;

  return (
    <SceneErrorBoundary fallback={null}>
      <Suspense fallback={<Spinner />}>
        <Spline scene={scene} />
      </Suspense>
    </SceneErrorBoundary>
  );
};

export default SplineScene;
