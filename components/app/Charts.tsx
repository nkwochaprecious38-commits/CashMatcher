"use client";
import { ResponsiveContainer, BarChart as RB, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
export function BarChart({ data }: { data: { name: string; value: number }[] }) {
  return (<div className="mt-4 h-64"><ResponsiveContainer><RB data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" fontSize={12} /><YAxis allowDecimals={false} fontSize={12} /><Tooltip /><Bar dataKey="value" fill="#1F6FEB" radius={[6, 6, 0, 0]} /></RB></ResponsiveContainer></div>);
}
