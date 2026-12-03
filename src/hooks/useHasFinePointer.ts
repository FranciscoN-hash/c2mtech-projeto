import { useEffect, useState } from 'react';

/**
 * Detecta dispositivos com ponteiro de precisão (mouse/trackpad).
 * Um cursor customizado não faz sentido — e pode até atrapalhar — em
 * telas de toque, então essa checagem evita montar o componente nelas.
 */
export function useHasFinePointer() {
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setHasFinePointer(mediaQuery.matches);

    function onChange(e: MediaQueryListEvent) {
      setHasFinePointer(e.matches);
    }

    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return hasFinePointer;
}
// Antryon - Identificacao: hook para detectar dispositivos com ponteiro fino.
