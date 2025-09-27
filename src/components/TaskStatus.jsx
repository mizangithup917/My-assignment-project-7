import React from "react";

const TaskStatus = ({ inProgress, onComplete }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Task Status</h2>
      <div className="bg-white shadow rounded-lg p-4">
        {inProgress.length === 0 ? (
          <p className="text-gray-600 text-sm">No tasks in progress.</p>
        ) : (
          <ul className="space-y-2">
            {inProgress.map((task) => (
              <li key={task.id} className="items-center justify-between bg-gray-100 px-3 py-2 rounded">
                <span className="text-sm font-medium">{task.title}</span>
                <button
                  onClick={() => onComplete(task)}
                  className="bg-[#02A53B] text-white w-full text-2xl  py-1 rounded hover:bg-green-500"
                >
                Complete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TaskStatus;
