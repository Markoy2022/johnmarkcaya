import React, { useState, useMemo } from "react";

const FCFS = () => {
  const [processes, setProcesses] = useState([]);
  const [name, setName] = useState("");
  const [burstTime, setBurstTime] = useState("");

  // Add process to queue
  const handleAddProcess = () => {
    if (!name || !burstTime) {
      alert("Please enter both Process Name and Burst Time.");
      return;
    }

    setProcesses([...processes, { name, burstTime: Number(burstTime) }]);
    setName("");
    setBurstTime("");
  };

  // Delete process
  const handleDeleteProcess = (index) => {
    const newProcesses = [...processes];
    newProcesses.splice(index, 1);
    setProcesses(newProcesses);
  };

  // Calculate schedule
  const schedule = useMemo(() => {
    let currentTime = 0;
    return processes.map((process, index) => {
      const waitingTime = currentTime;
      const turnaroundTime = waitingTime + process.burstTime;
      currentTime += process.burstTime;
      return { ...process, order: index + 1, waitingTime, turnaroundTime };
    });
  }, [processes]);

  // Calculate averages
  const averageWaitingTime = schedule.length
    ? (schedule.reduce((acc, p) => acc + p.waitingTime, 0) / schedule.length).toFixed(2)
    : 0;
  const averageTurnaroundTime = schedule.length
    ? (schedule.reduce((acc, p) => acc + p.turnaroundTime, 0) / schedule.length).toFixed(2)
    : 0;

  return (
    <section className="min-h-screen bg-[#0f0f0f] px-4 py-16 md:px-8 lg:px-16 text-white">
      <div className="mx-auto max-w-4xl rounded-2xl bg-[#1a1a1a] p-8 shadow-lg">
        <h2 className="text-3xl font-bold mb-6">FCFS CPU Scheduling</h2>

        {/* Add Process Form */}
        <div className="mb-8 p-4 rounded-xl bg-[#141414] border border-gray-700 flex flex-col md:flex-row gap-3 items-center">
          <input
            type="text"
            placeholder="Process Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-4 py-2 rounded-lg bg-[#0f0f0f] border border-gray-600 text-white focus:outline-none flex-1"
          />
          <input
            type="number"
            placeholder="Burst Time"
            value={burstTime}
            onChange={(e) => setBurstTime(e.target.value)}
            className="px-4 py-2 rounded-lg bg-[#0f0f0f] border border-gray-600 text-white w-32"
          />
          <button
            onClick={handleAddProcess}
            className="px-6 py-2 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Add Process
          </button>
        </div>

        {/* Schedule Table */}
        {schedule.length > 0 && (
          <div>
            <h3 className="text-2xl font-semibold mb-4">Process Schedule</h3>
            <div className="overflow-x-auto rounded-xl border border-gray-700">
              <table className="min-w-full divide-y divide-gray-600 text-white text-center">
                <thead className="bg-[#141414] text-gray-400">
                  <tr>
                    <th className="px-4 py-2">#</th>
                    <th className="px-4 py-2">Process</th>
                    <th className="px-4 py-2">Burst Time</th>
                    <th className="px-4 py-2">Waiting Time</th>
                    <th className="px-4 py-2">Turnaround Time</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {schedule.map((p, index) => (
                    <tr key={index} className="hover:bg-gray-800">
                      <td className="px-4 py-2">{p.order}</td>
                      <td className="px-4 py-2">{p.name}</td>
                      <td className="px-4 py-2">{p.burstTime}</td>
                      <td className="px-4 py-2">{p.waitingTime}</td>
                      <td className="px-4 py-2">{p.turnaroundTime}</td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => handleDeleteProcess(index)}
                          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Averages */}
            <div className="mt-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1 p-4 rounded-lg bg-[#141414] border border-gray-700 text-center">
                <p className="text-gray-400 uppercase text-sm">Average Waiting Time</p>
                <p className="text-xl font-bold">{averageWaitingTime}</p>
              </div>
              <div className="flex-1 p-4 rounded-lg bg-[#141414] border border-gray-700 text-center">
                <p className="text-gray-400 uppercase text-sm">Average Turnaround Time</p>
                <p className="text-xl font-bold">{averageTurnaroundTime}</p>
              </div>
            </div>
          </div>
        )}

        {/* No Processes Message */}
        {schedule.length === 0 && (
          <div className="mt-6 p-6 text-center text-gray-400 bg-[#141414] border border-gray-700 rounded-xl">
            No processes in the queue yet. Add one above to get started.
          </div>
        )}
      </div>
    </section>
  );
};

export default FCFS;
