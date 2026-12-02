import { Users, UserCheck, UserX } from 'lucide-react';

function StatsCards({ employees }) {
  const total = employees.length;
  const activeCount = employees.filter((emp) => emp.status === 'Active').length;
  const inactiveCount = employees.filter((emp) => emp.status === 'Inactive').length;

  const cards = [
    {
      label: 'Total',
      fullLabel: 'Total Employees',
      value: total,
      icon: Users,
      iconBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'Active',
      fullLabel: 'Active',
      value: activeCount,
      icon: UserCheck,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Inactive',
      fullLabel: 'Inactive',
      value: inactiveCount,
      icon: UserX,
      iconBg: 'bg-rose-50 text-rose-600',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-xs sm:p-5"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-slate-500 sm:hidden">
                {card.label}
              </p>
              <p className="hidden text-sm font-medium text-slate-500 sm:block">
                {card.fullLabel}
              </p>
              <p className="mt-0.5 text-lg font-bold text-slate-900 sm:mt-1 sm:text-2xl">
                {card.value}
              </p>
            </div>
            <div
              className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg sm:flex ${card.iconBg}`}
            >
              <Icon className="h-5 w-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;