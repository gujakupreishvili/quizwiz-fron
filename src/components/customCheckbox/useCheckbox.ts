import { useCallback } from 'react';

export const useCheckbox = (onChange: VoidFunction) => {
  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    onChange();
  }, [onChange]);

  return { handleClick };
};