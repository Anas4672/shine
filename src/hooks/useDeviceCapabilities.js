import { useEffect, useState } from 'react';

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] = useState({
    prefersReducedMotion: false,
    isLowPowerDevice: false,
    hasWebGL: true,
    ready: false,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const prefersReducedMotion = mediaQuery.matches;
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = navigator.deviceMemory ?? 4;
      const isLowPowerDevice = cores <= 2 || memory <= 2;
      const hasWebGL = detectWebGL();

      setCapabilities({
        prefersReducedMotion,
        isLowPowerDevice,
        hasWebGL,
        ready: true,
      });
    };

    evaluate();
    mediaQuery.addEventListener('change', evaluate);
    return () => mediaQuery.removeEventListener('change', evaluate);
  }, []);

  return capabilities;
}
