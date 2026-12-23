import { Menu } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { AppSidebar } from '@/components/layout/app-sidebar';

export type MobileNavLabels = {
  openMenu: string;
  menuTitle: string;
};

export const DEFAULT_MOBILE_NAV_LABELS: MobileNavLabels = {
  openMenu: 'Open navigation menu',
  menuTitle: 'Navigation Menu',
};

type MobileNavProps = {
  labels?: Partial<MobileNavLabels>;
};

export function MobileNav({ labels }: MobileNavProps = {}) {
  const text = { ...DEFAULT_MOBILE_NAV_LABELS, ...labels };
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          ref={triggerRef}
          variant="ghost"
          size="sm"
          type="button"
          className="lg:hidden"
          aria-label={text.openMenu}
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="start"
        className="w-[260px] p-0"
        onCloseAutoFocus={(event) => {
          // Controlled sheets can fail to restore focus to the trigger in
          // real browsers (Playwright). Keep Escape / dismiss a11y-correct.
          event.preventDefault();
          triggerRef.current?.focus();
        }}
      >
        <SheetTitle className="sr-only">{text.menuTitle}</SheetTitle>
        <AppSidebar onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
