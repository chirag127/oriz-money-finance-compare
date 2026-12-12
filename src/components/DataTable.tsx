import { Button, Card, cn } from '@chirag127/oriz-shell';
import { useMemo, useState } from 'react';

interface Cell {
  t: string;
  c: string;
}

interface Props {
  head: string[];
  rows: Cell[][];
  caption: string;
}

const cls = (c: string) => (c === 'free' ? 'good' : c === 'highlight' ? 'best' : '');

function compare(a: string, b: string): number {
  const na = Number.parseFloat(a.replace(/[^0-9.]/g, ''));
  const nb = Number.parseFloat(b.replace(/[^0-9.]/g, ''));
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
  return a.localeCompare(b);
}

export default function DataTable({ head, rows, caption }: Props) {
  const [sort, setSort] = useState<{ col: number; dir: 1 | -1 } | null>(null);
  const sorted = useMemo(() => {
    if (!sort) return rows;
    return [...rows].sort((a, b) => compare(a[sort.col]?.t ?? '', b[sort.col]?.t ?? '') * sort.dir);
  }, [rows, sort]);
  const toggle = (col: number) =>
    setSort((s) => (s && s.col === col ? { col, dir: s.dir === 1 ? -1 : 1 } : { col, dir: 1 }));

  return (
    <Card className="gap-0 overflow-x-auto py-0">
      <table className="w-full min-w-max border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted text-left">
          <tr>
            {head.map((h, i) => (
              <th
                key={h}
                scope="col"
                className="px-1 py-1"
                aria-sort={sort?.col === i ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}
              >
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => toggle(i)}
                  className="font-semibold uppercase tracking-wide"
                >
                  {h}
                  {sort?.col === i ? (sort.dir === 1 ? ' ↑' : ' ↓') : ''}
                </Button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r[0]?.t} className="border-t hover:bg-muted/50">
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={c.t} scope="row" className="px-3 py-2.5 text-left font-medium whitespace-nowrap">
                    {c.t}
                  </th>
                ) : (
                  // biome-ignore lint/suspicious/noArrayIndexKey: columns are positional
                  <td key={i} className={cn('num px-3 py-2.5', cls(c.c))}>
                    {c.t}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
