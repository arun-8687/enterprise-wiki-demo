import { SIDEBAR, isGroup } from '../../lib/nav';
import { SidebarItem, SidebarGroup } from './SidebarItem';

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="text-sm">
      <ul className="space-y-0.5">
        {SIDEBAR.map((entry, i) =>
          isGroup(entry) ? (
            <SidebarGroup key={entry.label} group={entry} onNavigate={onNavigate} />
          ) : (
            <li key={i}>
              <SidebarItem leaf={entry} onNavigate={onNavigate} />
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
