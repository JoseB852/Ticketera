import React, { useContext, useMemo } from "react";
import { TicketsContext } from "../../../context/TicketsContext";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend
} from "recharts";
import "./Dashboard.css";

export default function Dashboard() {
  const { tickets } = useContext(TicketsContext);

  const stats = useMemo(() => {
    const count = (status) => tickets.filter(t => t.status === status).length;

    return {
      total: tickets.length,
      todo: count("todo"),
      inProgress: count("in-progress"),
      inReview: count("in-review"),
      done: count("done"),
      highPriority: tickets.filter(t => t.priority === "Alta").length
    };
  }, [tickets]);

  const chartData = [
    { name: "To Do", value: stats.todo },
    { name: "In Progress", value: stats.inProgress },
    { name: "In Review", value: stats.inReview },
    { name: "Done", value: stats.done }
  ];

  const COLORS = ["#6366f1", "#f59e0b", "#ef4444", "#22c55e"];

  const recent = useMemo(
    () => [...tickets].slice(-5).reverse(),
    [tickets]
  );

  const critical = useMemo(
    () => tickets.filter(t => t.priority === "Alta" && t.status !== "done"),
    [tickets]
  );

  return (
    <div className="dashboard-container">

      {/* HEADER */}
      <div className="dashboard-header">
        <h2>📊 Dashboard</h2>
        <p>Resumen general del sistema de tickets</p>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">

        <Kpi title="Total" value={stats.total} color="#6366f1" />
        <Kpi title="To Do" value={stats.todo} color="#6b7280" />
        <Kpi title="In Progress" value={stats.inProgress} color="#f59e0b" />
        <Kpi title="In Review" value={stats.inReview} color="#ef4444" />
        <Kpi title="Done" value={stats.done} color="#22c55e" />
        <Kpi title="Alta prioridad" value={stats.highPriority} color="#dc2626" />

      </div>

      {/* MAIN GRID */}
      <div className="dashboard-grid">

        {/* CHART */}
        <div className="card glass">
          <h3>Distribución de tickets</h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* ACTIVITY */}
        <div className="card glass">
          <h3>Actividad reciente</h3>

          {recent.length === 0 && (
            <p className="muted">Sin actividad reciente</p>
          )}

          {recent.map(t => (
            <div key={t.id} className="activity-item">
              <span>🟢</span>
              <div>
                <b>{t.title}</b>
                <small>{t.status}</small>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* CRITICAL */}
      <div className="card danger">
        <h3>🚨 Tickets críticos</h3>

        {critical.length === 0 ? (
          <p className="muted">No hay tickets críticos 🎉</p>
        ) : (
          critical.map(t => (
            <div key={t.id} className="critical-item">
              🔴 <b>{t.title}</b> — {t.priority}
            </div>
          ))
        )}
      </div>

    </div>
  );
}

/* KPI */
function Kpi({ title, value, color }) {
  return (
    <div className="kpi-card" style={{ borderColor: color }}>
      <h4>{title}</h4>
      <h2 style={{ color }}>{value}</h2>
    </div>
  );
}