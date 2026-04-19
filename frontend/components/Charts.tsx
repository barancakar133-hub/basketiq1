'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const axisStyle = {
  stroke: 'rgba(255,255,255,.35)',
  fontSize: 12,
};

export function ExpectedTotalChart({
  data,
}: {
  data: Array<{ label: string; expected_total: number }>;
}) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
          <XAxis dataKey="label" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: '#0b1728',
              border: '1px solid rgba(255,255,255,.08)',
              borderRadius: 12,
              color: '#fff',
            }}
          />
          <Line type="monotone" dataKey="expected_total" stroke="#58c9ff" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExpectedMarginChart({
  data,
}: {
  data: Array<{ label: string; expected_margin: number }>;
}) {
  return (
    <div className="chart-wrap small">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
          <XAxis dataKey="label" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: '#0b1728',
              border: '1px solid rgba(255,255,255,.08)',
              borderRadius: 12,
              color: '#fff',
            }}
          />
          <Bar dataKey="expected_margin" fill="#3965ff" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ValueEdgeChart({
  data,
}: {
  data: Array<{ label: string; value_edge_pct: number }>;
}) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical">
          <CartesianGrid stroke="rgba(255,255,255,.06)" horizontal={false} />
          <XAxis type="number" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis dataKey="label" type="category" tick={axisStyle} axisLine={false} tickLine={false} width={100} />
          <Tooltip
            contentStyle={{
              background: '#0b1728',
              border: '1px solid rgba(255,255,255,.08)',
              borderRadius: 12,
              color: '#fff',
            }}
          />
          <Bar dataKey="value_edge_pct" fill="#58c9ff" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
