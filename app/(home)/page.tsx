
import { fetchTodos } from "@/src/api/action"
import { TodosBarChart } from "@/src/layout/barChart"

import { Header } from "@/src/layout/Header"
import { TaskPieChart } from "@/src/layout/pieChart"

export default async function page() {
  const todos=await fetchTodos()

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
          <p className="text-gray-600">Overview of your tasks and productivity</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <TaskPieChart data={todos.data} />
          <TodosBarChart data={todos.data} />
        </div>
      </main>
    </div>
  )
}
