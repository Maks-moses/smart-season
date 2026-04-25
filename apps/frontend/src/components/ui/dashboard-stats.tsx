import { Card } from "./card";

interface DashboardStatItem {
  label: string;
  value: string | number;
  accent?: string;
}

export function DashboardStats({ items }: { items: DashboardStatItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label} className="p-6">
          <dl>
            <dt className="text-sm text-ink-soft">{item.label}</dt>
            <dd className={`mt-3 text-3xl font-semibold ${item.accent ?? "text-ink"}`}>
              {item.value}
            </dd>
          </dl>
        </Card>
      ))}
    </div>
  );
}
