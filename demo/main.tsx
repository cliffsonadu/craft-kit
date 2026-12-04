import * as React from 'react';
import { createRoot } from 'react-dom/client';
import '../registry/craft-kit/craft-kit.css';
import './playground.css';
import {
  Button, Dialog, DialogTrigger, DialogContent, DialogClose,
  Drawer, DrawerTrigger, DrawerContent, DrawerClose,
  Menu, MenuTrigger, MenuContent, MenuItem, MenuSeparator,
  Popover, PopoverTrigger, PopoverContent,
  Tooltip, TooltipProvider, Tabs, TabList, Tab, TabPanel,
  Field, Switch, Skeleton, Toaster, useToast, CommandMenu,
} from '../registry/craft-kit';

function ToastDemo() {
  const toast = useToast();
  return (
    <Button variant="secondary" onClick={() => toast.add({ title: 'Export finished', description: 'The file is in your downloads.' })}>
      Show toast
    </Button>
  );
}

function App() {
  return (
    <Toaster>
      <TooltipProvider>
        <main className="pg">
          <header className="pg-head">
            <h1>craft-kit</h1>
            <p>Unstyled behaviour from Base UI. Every colour, radius and timing comes from the project's --ck-* tokens. This page uses the neutral fallback.</p>
          </header>

          <section className="pg-row" aria-label="Buttons">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Delete</Button>
            <Button loading>Saving</Button>
          </section>

          <section className="pg-row" aria-label="Overlays">
            <Dialog>
              <DialogTrigger render={<Button variant="secondary" />}>Open dialog</DialogTrigger>
              <DialogContent title="Archive project" description="It moves to the archive and can be restored for 30 days.">
                <div className="ck-actions">
                  <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                  <DialogClose render={<Button />}>Archive</DialogClose>
                </div>
              </DialogContent>
            </Dialog>
            <Drawer side="right">
              <DrawerTrigger render={<Button variant="secondary" />}>Open drawer</DrawerTrigger>
              <DrawerContent title="Filters" description="Swipe right or press Escape to close.">
                <div style={{ marginTop: 24 }}><DrawerClose render={<Button variant="secondary" />}>Done</DrawerClose></div>
              </DrawerContent>
            </Drawer>
            <Drawer side="bottom">
              <DrawerTrigger render={<Button variant="secondary" />}>Bottom sheet</DrawerTrigger>
              <DrawerContent title="Share" description="Swipe down to close." />
            </Drawer>
            <Menu>
              <MenuTrigger render={<Button variant="secondary" />}>Menu</MenuTrigger>
              <MenuContent>
                <MenuItem>Rename</MenuItem>
                <MenuItem>Duplicate</MenuItem>
                <MenuSeparator />
                <MenuItem disabled>Move…</MenuItem>
              </MenuContent>
            </Menu>
            <Popover>
              <PopoverTrigger render={<Button variant="secondary" />}>Popover</PopoverTrigger>
              <PopoverContent title="Due date" description="Shown to everyone on the project." />
            </Popover>
            <Tooltip label="Copies the share link">
              <Button variant="ghost" aria-label="Copy link">⧉</Button>
            </Tooltip>
            <ToastDemo />
          </section>

          <section className="pg-grid">
            <Tabs defaultValue="details">
              <TabList>
                <Tab value="details">Details</Tab>
                <Tab value="activity">Activity</Tab>
                <Tab value="files">Files</Tab>
              </TabList>
              <TabPanel value="details"><p className="pg-p">Panel content sits here.</p></TabPanel>
              <TabPanel value="activity"><p className="pg-p">Recent activity.</p></TabPanel>
              <TabPanel value="files"><p className="pg-p">Attached files.</p></TabPanel>
            </Tabs>
            <form className="pg-form" onSubmit={(e) => e.preventDefault()}>
              <Field label="Email" type="email" name="email" autoComplete="email" spellCheck={false} placeholder="name@studio.com…" description="Used for delivery links." requiredMessage="Enter an email address." required />
              <Switch label="Notify me when files are ready" defaultChecked />
              <div className="pg-row"><Button type="submit">Save</Button></div>
            </form>
            <div className="pg-skeleton" aria-label="Loading example">
              <Skeleton height={20} width="60%" />
              <Skeleton height={14} />
              <Skeleton height={14} width="80%" />
            </div>
          </section>
          <p className="pg-p">Press Cmd or Ctrl + K for the command menu.</p>
        </main>
        <CommandMenu
          actions={[
            { id: 'new', label: 'New project', group: 'Create', onSelect: () => {} },
            { id: 'invite', label: 'Invite collaborator', group: 'Create', onSelect: () => {} },
            { id: 'settings', label: 'Open settings', group: 'Go to', onSelect: () => {} },
          ]}
        />
      </TooltipProvider>
    </Toaster>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
