import { useEffect, useState } from 'react';

/**
 * Detects user motion preferences, mobile screen size, and WebGL capability
 * so 3D scenes gracefully adapt or simplify on constrained devices.
 */
export function useScenePerformance() {
  const [state, setState] = useState({
    prefersReducedMotion: false,
    isMobile: false,
    webglSupported: true,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    let webglSupported = true;
    try {
      const canvas = document.createElement('canvas');
      webglSupported = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') || canvas.getContext('webgl'))
      );
    } catch {
      webglSupported = false;
    }

    const update = () => {
      setState({
        prefersReducedMotion: motionQuery.matches,
        isMobile: mobileQuery.matches,
        webglSupported,
      });
    };

    update();
    motionQuery.addEventListener('change', update);
    mobileQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      mobileQuery.removeEventListener('change', update);
    };
  }, []);

  return state;
}
