export const addOutsideClickListener = (element: HTMLElement, onClose: () => void) => {
  const handler = (e: MouseEvent) => {
    if (e.target instanceof Node && !element.contains(e.target)) {
      onClose();
    }
  };
  document.addEventListener('click', handler, true);
  return () => document.removeEventListener('click', handler, true);
};