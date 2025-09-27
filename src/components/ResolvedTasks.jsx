import React from "react";

const ResolvedTasks = ({ resolved }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Resolved Tasks</h2>
      <div className="bg-white shadow rounded-lg p-4">
        {resolved.length === 0 ? (
          <p className="text-gray-500 text-sm">No resolved tasks yet.</p>) : (
          <ul className="space-y-2">
            {resolved.map((task) => (
              <li
                key={task.id}
                className="bg-green-100 text-green-800 px-3 py-2 rounded text-sm font-medium"
              >
                {task.title}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ResolvedTasks;
