import React from "react";

const CustomerTickets = ({ ticketData, onCardClick }) => {
  return (
  
    <div className="">
      <h1 className="text-2xl font-bold mb-5 ">CustomerTickets</h1>
        <div className="w-full grid md:grid-cols-2 gap-4">
              {ticketData.map((ticket) => (
            <div
              key={ticket.id}
              onClick={() => onCardClick(ticket)}
              className="bg-white rounded-lg shadow border p-4 cursor-pointer hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-sm font-semibold text-gray-800">
                  {ticket.title}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    ticket.status === "Open"
                      ? "bg-green-100 text-green-700"
                      : ticket.status === "In Progress"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {ticket.status}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">{ticket.description}</p>
              <div className="flex items-center justify-between text-xs mt-3">
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">#{ticket.id}</span>
                  <span
                    className={`font-semibold ${
                      ticket.priority === "High"
                        ? "text-red-500"
                        : ticket.priority === "Medium"
                        ? "text-yellow-400"
                        : "text-green-500"
                    }`}
                  >
                    {ticket.priority.toUpperCase()}PRIORITY
                  </span>
                </div>
                <div className="flex items-center gap-3 text-gray-500">
                  <span>{ticket.customer}</span>
                  <div className="flex items-center gap-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor">

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"/>
                    </svg>
                    <span>
                      {new Date(ticket.createdAt).toLocaleDateString()}
                    </span>  
                  </div>
                </div>
              </div>
            </div>
              ))}
        </div>
    </div>
  );
};

export default CustomerTickets;