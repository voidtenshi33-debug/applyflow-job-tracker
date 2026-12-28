import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  CategoryBreakdownItem,
  MonthlyActivityPoint,
  StatusDistributionItem,
} from '../utils/analytics';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function ChartCard({ title, subtitle, children }: ChartCardProps) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] dark:border-[#222733] dark:bg-[#12151C]">
      <div className="mb-4">
        <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        ) : null}
      </div>
      {children}
    </div>
  );
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
  }>;
  label?: string;
}

function ChartTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-md dark:border-[#2A303E] dark:bg-[#171B24]">
      {label ? (
        <p className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
          {label}
        </p>
      ) : null}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color || '#6366f1' }}
              />
              {entry.name}
            </span>
            <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StatusDistributionChartProps {
  data: StatusDistributionItem[];
  total: number;
  height?: number;
}

export function StatusDistributionChart({
  data,
  total,
  height = 240,
}: StatusDistributionChartProps) {
  const nonZero = data.filter((item) => item.value > 0);

  if (total === 0) {
    return (
      <div
        className="flex items-center justify-center text-xs text-slate-400 dark:text-slate-500"
        style={{ height }}
      >
        Add applications to see status distribution.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
      <div className="relative" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={nonZero}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="62%"
              outerRadius="86%"
              paddingAngle={nonZero.length > 1 ? 3 : 0}
              strokeWidth={0}
              isAnimationActive={false}
            >
              {nonZero.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 tabular-nums">
            {total}
          </span>
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Total
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="truncate text-xs font-medium text-slate-700 dark:text-slate-300">
                {item.name}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs tabular-nums shrink-0">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {item.value}
              </span>
              <span className="w-9 text-right text-slate-400 dark:text-slate-500">
                {item.percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface MonthlyActivityChartProps {
  data: MonthlyActivityPoint[];
  height?: number;
  showInterviews?: boolean;
}

export function MonthlyActivityChart({
  data,
  height = 240,
  showInterviews = false,
}: MonthlyActivityChartProps) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="appsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.22} />
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="intGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.18} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="currentColor"
            className="text-slate-200/80 dark:text-slate-800"
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            dy={6}
          />
          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#94a3b8' }}
          />
          <Tooltip content={<ChartTooltip />} />
          <Area
            type="monotone"
            dataKey="applications"
            name="Applications"
            stroke="#4f46e5"
            strokeWidth={2}
            fill="url(#appsGradient)"
            activeDot={{ r: 4, strokeWidth: 0, fill: '#4f46e5' }}
            isAnimationActive={false}
          />
          {showInterviews ? (
            <Area
              type="monotone"
              dataKey="interviews"
              name="Interviews"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#intGradient)"
              activeDot={{ r: 4, strokeWidth: 0, fill: '#10b981' }}
              isAnimationActive={false}
            />
          ) : null}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

interface BreakdownBarChartProps {
  data: CategoryBreakdownItem[];
  barColor?: string;
  height?: number;
}

export function BreakdownBarChart({
  data,
  barColor = '#4f46e5',
  height = 220,
}: BreakdownBarChartProps) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 18, left: 10, bottom: 4 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={false}
            stroke="currentColor"
            className="text-slate-200/80 dark:text-slate-800"
          />
          <XAxis
            type="number"
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#94a3b8' }}
          />
          <YAxis
            type="category"
            dataKey="name"
            axisLine={false}
            tickLine={false}
            width={74}
            tick={{ fontSize: 12, fill: '#64748b' }}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(99, 102, 241, 0.06)' }} />
          <Bar
            dataKey="count"
            name="Applications"
            fill={barColor}
            radius={[0, 6, 6, 0]}
            barSize={22}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
