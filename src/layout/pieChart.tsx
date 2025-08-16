"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

interface PieChartProps {
  data: Array<{ userId: number; id: number; title: string; completed: boolean }>
}

export function TaskPieChart({ data }: PieChartProps) {
  const completedTasks = data.filter((task) => task.completed).length
  const pendingTasks = data.filter((task) => !task.completed).length

  const chartData = [
    { name: "Completed", value: completedTasks, color: "#ec4899" },
    { name: "Pending", value: pendingTasks, color: "#f9a8d4" },
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm border border-pink-100  p-2 lg:p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Task Status</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={120} paddingAngle={5} dataKey="value">
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
