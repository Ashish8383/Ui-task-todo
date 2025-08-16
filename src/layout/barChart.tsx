"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface BarChartProps {
  data: Array<{ userId: number; id: number; title: string; completed: boolean }>
}

export function TodosBarChart({ data }: BarChartProps) {

  const userTodos = data.reduce(
    (acc, todo) => {
      const userId = todo.userId
      if (!acc[userId]) {
        acc[userId] = 0
      }
      acc[userId]++
      return acc
    },
    {} as Record<number, number>,
  )

  const chartData = Object.entries(userTodos).map(([userId, count]) => ({
    user: `User ${userId}`,
    todos: count,
  }))

  return (
    <div className="bg-white rounded-lg w-full shadow-sm border border-pink-100 p-2 lg:p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Todos per User</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right:10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
            <XAxis dataKey="user" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fdf2f8",
                border: "1px solid #f9a8d4",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="todos" fill="#ec4899" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
