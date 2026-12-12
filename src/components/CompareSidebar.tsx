import {
  Button,
  Card,
  CardContent,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@chirag127/oriz-shell';
import { useState } from 'react';

interface TocItem {
  id: string;
  label: string;
}

function TocList({ toc, onPick }: { toc: TocItem[]; onPick?: () => void }) {
  return (
    <nav aria-label="On this page">
      <p className="mb-2 px-2 text-sm font-semibold text-muted-foreground">On this page</p>
      <ul className="grid gap-1">
        {toc.map((t) => (
          <li key={t.id}>
            <Button asChild variant="ghost" size="sm" className="w-full justify-start">
              <a href={`#${t.id}`} onClick={onPick}>
                {t.label}
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function CompareSidebar({ toc }: { toc: TocItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="mb-4 lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline">Contents</Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="px-4">
              <TocList toc={toc} onPick={() => setOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
      <aside aria-label="Page navigation" className="hidden w-64 shrink-0 self-start lg:block">
        <Card size="sm">
          <CardContent>
            <TocList toc={toc} />
          </CardContent>
        </Card>
      </aside>
    </>
  );
}
