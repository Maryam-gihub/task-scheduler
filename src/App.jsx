import './App.css'
import Task from './components/Task.jsx'

function App() {
  return (
    <div>
      <Task />
    </div>
  )
}

export default App
{/* <table className="w-full border-collapse mt-4">
  <thead>
    <tr className="bg-gray-200">
      <th className="border px-2 py-1 text-left">S/N</th>
      <th className="border px-2 py-1 text-left">Task</th>
      <th className="border px-2 py-1 text-left">Action</th>
    </tr>
  </thead>
  <tbody>
    {queue.map((item, index) => (
      <tr key={index} className="bg-white hover:bg-gray-50">
        <td className="border px-2 py-1">{index + 1}</td>
        <td className="border px-2 py-1">{item}</td>
        <td className="border px-2 py-1">
          <button
            onClick={() => handleProcess(index)}
            disabled={index !== 0} // Only the first task is clickable (FIFO)
            className={`px-2 py-1 rounded text-white ${
              index === 0 ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Process
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table> */}
