import { X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { useLockBody } from '../../hooks/useLockBody';

export function MobileSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  useLockBody(open);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="absolute left-0 top-0 h-full w-[300px] max-w-[85vw] overflow-y-auto border-r border-border bg-surface p-4 shadow-modal"
      >
        <div className="mb-4 flex justify-end">
          <button onClick={onClose} aria-label="Close navigation" className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-primary-50 dark:hover:bg-white/5">
            <X size={20} />
          </button>
        </div>
        <Sidebar onNavigate={onClose} />
      </div>
    </div>
  );
}
