/** Styles shared by the native <dialog> components (ConfirmDialog, NameDialog). */
export const DIALOG_STYLES = `
  dialog {
    width: calc(100% - 32px); max-width: 480px; padding: 0; border: 0; background: transparent; color: var(--ink);
  }
  dialog::backdrop { background: rgba(42, 26, 18, 0.72); }
  .box {
    background: var(--paper); border: 2px solid var(--gold-deep); border-radius: 22px; padding: 24px;
    box-shadow: 0 8px 24px rgba(42, 26, 18, 0.25); display: flex; flex-direction: column; gap: 14px;
  }
  h2 {
    margin: 0; font-family: var(--font-heading); font-weight: 600; font-size: 24px; line-height: 1.25;
    color: var(--ink); letter-spacing: 0; overflow-wrap: anywhere;
  }
  .message { margin: 0; font-size: 15px; line-height: 1.5; color: var(--ink-soft); }
  .buttons { display: flex; gap: 10px; justify-content: flex-end; flex-wrap: wrap; }
  .buttons button {
    min-height: 44px; padding: 0 20px; border-radius: 999px; border: 2px solid var(--ink); background: transparent;
    color: var(--ink); font: 500 15px Roboto, system-ui, sans-serif; cursor: pointer;
  }
  .buttons button:not(:disabled):hover { background: rgba(224, 180, 90, 0.18); }
  .buttons button:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
  .buttons button:disabled { opacity: 0.35; cursor: default; }
  .buttons .confirm { border-color: var(--gold-deep); background: var(--gold-deep); font-weight: 700; }
  .buttons .confirm:not(:disabled):hover { background: var(--gold); }
  .buttons .confirm.danger { border-color: var(--danger); background: var(--danger); color: #fff; }
  .buttons .confirm.danger:not(:disabled):hover { background: #7f2318; }
`;

/** Opens a native dialog as modal, or just shows it where showModal is missing (older browsers, jsdom). */
export function openModal(dialog: HTMLDialogElement): void {
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}
