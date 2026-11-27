import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useScenePerformance } from '../../hooks/useScenePerformance';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

/**
 * Viewport-aware, error-bounded React Three Fiber Canvas.
 * Unmounts offscreen WebGL contexts cleanly to stay well below browser limits
 * and renders `fallback` on mobile (when `disableOnMobile` is true) or if WebGL is unavailable.
 */
export default function ViewportCanvas({
  children,
  fallback = null,
  className = '',
  camera = { position: [0, 0, 5], fov: 45 },
  dpr = [1, 1.75],
  disableOnMobile = false,
  alwaysMounted = false,
  rootMargin = '280px',
  glProps = {},
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(alwaysMounted);
  const { prefersReducedMotion, isMobile, webglSupported } = useScenePerformance();

  useEffect(() => {
    if (alwaysMounted) {
      setIsVisible(true);
      return undefined;
    }

    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [alwaysMounted, rootMargin]);

  const shouldUseFallback =
    !webglSupported || (disableOnMobile && isMobile);

  return (
    <div ref={containerRef} className={`relative w-full h-full ${className}`}>
      {shouldUseFallback ? (
        fallback
      ) : (
        <WebGLErrorBoundary fallback={fallback}>
          {isVisible ? (
            <Canvas
              dpr={isMobile ? [1, 1.25] : dpr}
              camera={camera}
              frameloop={prefersReducedMotion ? 'demand' : 'always'}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
                ...glProps,
              }}
              style={{ width: '100%', height: '100%', display: 'block' }}
            >
              <Suspense fallback={null}>{children}</Suspense>
            </Canvas>
          ) : (
            fallback
          )}
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
