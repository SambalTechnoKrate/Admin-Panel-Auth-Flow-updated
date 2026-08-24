import {
  dashboardStats,
  growthSeries,
  revenueSeries,
  recentActivity,
  listingStatusOverview,
} from "../../data/properties";

const toneStyles = {
  blue: "bg-blue-100 text-blue-600",
  green: "bg-emerald-100 text-emerald-600",
  purple: "bg-violet-100 text-violet-600",
  teal: "bg-teal-100 text-teal-600",
};

const dotStyles = {
  green: "bg-emerald-500",
  blue: "bg-blue-500",
  purple: "bg-violet-500",
  teal: "bg-teal-500",
  amber: "bg-amber-500",
  red: "bg-red-500",
  gray: "bg-slate-400",
};

function StatCard({ label, value, trend, tone }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold ${toneStyles[tone]}`}
        >
          ●
        </span>
        <span className="text-xs font-semibold text-emerald-600">
          ↗ {trend}
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  );
}

// Builds a smooth-ish SVG path from a list of values across a fixed viewbox.
function buildLinePath(values, width, height, padding = 8) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = (width - padding * 2) / (values.length - 1);

  return values
    .map((v, i) => {
      const x = padding + i * step;
      const y = height - padding - ((v - min) / range) * (height - padding * 2);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function GrowthChart() {
  const width = 320;
  const height = 160;
  const listingsPath = buildLinePath(growthSeries.listings, width, height);
  const usersPath = buildLinePath(growthSeries.users, width, height);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900">
            Listings &amp; User Growth
          </h3>
          <p className="text-xs text-slate-400">Last 7 months</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-orange-400" /> Listings
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-400" /> Users
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="h-40 w-full">
        <path d={listingsPath} fill="none" stroke="#fb923c" strokeWidth="2.5" />
        <path
          d={usersPath}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
      </svg>
      <div className="mt-1 flex justify-between text-[11px] text-slate-400">
        {growthSeries.labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

function RevenueChart() {
  const width = 320;
  const height = 160;
  const path = buildLinePath(revenueSeries.values, width, height);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-900">Revenue</h3>
          <p className="text-xs text-slate-400">Monthly transactions</p>
        </div>
        <span className="text-xs font-semibold text-emerald-600">
          ↗ +11.01%
        </span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="h-40 w-full">
        <defs>
          <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`${path} L${width - 8},${height - 8} L8,${height - 8} Z`}
          fill="url(#revenueFill)"
          stroke="none"
        />
        <path d={path} fill="none" stroke="#06b6d4" strokeWidth="2.5" />
      </svg>
      <div className="mt-1 flex justify-between text-[11px] text-slate-400">
        {revenueSeries.labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

function RecentActivity() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-slate-900">Recent Activity</h3>
        <button className="text-sm font-medium text-blue-600 hover:underline">
          View All
        </button>
      </div>
      <ul className="space-y-4">
        {recentActivity.map((item) => (
          <li key={item.text} className="flex items-start gap-3">
            <span
              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dotStyles[item.tone]}`}
            />
            <div className="min-w-0">
              <p className="text-sm text-slate-700">{item.text}</p>
              <p className="text-xs text-slate-400">{item.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ListingStatusOverview() {
  const total = listingStatusOverview.reduce((sum, s) => sum + s.value, 0);
  let cumulative = 0;
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  const colorMap = {
    green: "#10b981",
    amber: "#f59e0b",
    red: "#ef4444",
    gray: "#cbd5e1",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-slate-900">
          Listing Status Overview
        </h3>
        <span className="text-xs font-medium text-slate-400">This Month</span>
      </div>

      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative h-36 w-36 shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            {listingStatusOverview.map((slice) => {
              const fraction = slice.value / total;
              const dash = fraction * circumference;
              const offset = cumulative * circumference;
              cumulative += fraction;
              return (
                <circle
                  key={slice.label}
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke={colorMap[slice.tone]}
                  strokeWidth="14"
                  strokeDasharray={`${dash} ${circumference - dash}`}
                  strokeDashoffset={-offset}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-slate-900">
              {total.toLocaleString()}
            </span>
            <span className="text-[11px] text-slate-400">Total Listings</span>
          </div>
        </div>

        <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-1">
          {listingStatusOverview.map((slice) => (
            <li key={slice.label} className="flex items-center gap-2 text-sm">
              <span
                className={`h-2.5 w-2.5 rounded-full ${dotStyles[slice.tone]}`}
              />
              <span className="text-slate-600">{slice.label}</span>
              <span className="ml-auto font-medium text-slate-800">
                {slice.value.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GrowthChart />
        <RevenueChart />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RecentActivity />
        <ListingStatusOverview />
      </div>
    </div>
  );
}

export default Dashboard;
