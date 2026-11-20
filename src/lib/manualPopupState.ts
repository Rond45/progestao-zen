// Estado compartilhado simples para coordenar o popup do manual com o AnuncioPopup.
type Listener = (v: boolean) => void;
let pending = true; // até o perfil carregar, assume que o manual pode precisar abrir
const listeners = new Set<Listener>();
export const getManualPending = () => pending;
export const setManualPending = (v: boolean) => {
  pending = v;
  listeners.forEach((l) => l(v));
};
export const subscribeManualPending = (l: Listener) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};
