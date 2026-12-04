'use client';
import * as React from 'react';
import { Command } from 'cmdk';
import { Dialog } from '@base-ui/react/dialog';

export interface CommandAction {
  id: string;
  label: string;
  group?: string;
  keywords?: string[];
  onSelect: () => void;
}

export interface CommandMenuProps {
  actions: CommandAction[];
  placeholder?: string;
  /** Key used with Cmd or Ctrl to open. Default "k". */
  shortcut?: string;
}

/**
 * Cmd or Ctrl + K command menu. It opens without animation: it is used many
 * times a day, so motion would only slow it down (frequency rule).
 */
export function CommandMenu({ actions, placeholder = 'Type a command or search…', shortcut = 'k' }: CommandMenuProps) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() === shortcut && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shortcut]);

  const groups = React.useMemo(() => {
    const map = new Map<string, CommandAction[]>();
    for (const action of actions) {
      const key = action.group ?? '';
      map.set(key, [...(map.get(key) ?? []), action]);
    }
    return [...map.entries()];
  }, [actions]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className="ck-backdrop" />
        <Dialog.Popup className="ck-dialog ck-command-dialog" aria-label="Command menu">
          <Command className="ck-command" label="Command menu">
            <Command.Input placeholder={placeholder} autoFocus />
            <Command.List>
              <Command.Empty>No results</Command.Empty>
              {groups.map(([group, items]) => (
                <Command.Group key={group || 'default'} heading={group || undefined}>
                  {items.map((action) => (
                    <Command.Item
                      key={action.id}
                      value={action.label}
                      keywords={action.keywords}
                      onSelect={() => {
                        setOpen(false);
                        action.onSelect();
                      }}
                    >
                      {action.label}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>
          </Command>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
