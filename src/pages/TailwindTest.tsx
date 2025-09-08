import React from "react";

const TailwindTest: React.FC = () => {
  return (
    <div className="p-8 bg-gray-900 min-h-screen flex flex-col items-center justify-center gap-8">
      <h1 className="text-4xl font-bold text-blue-500 mb-4">
        Tailwind CSS Test
      </h1>
      <div className="flex flex-wrap gap-4">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Primary Button
        </button>
        <button className="px-6 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition">
          Success Button
        </button>
        <button className="px-6 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition">
          Danger Button
        </button>
      </div>
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6 mt-8">
        <p className="text-gray-700 text-lg mb-2">
          This is a card with Tailwind classes.
        </p>
        <input
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Type here..."
        />
        <div className="flex gap-2">
          <span className="inline-block px-3 py-1 bg-yellow-200 text-yellow-800 rounded-full text-xs font-semibold">
            Badge
          </span>
          <span className="inline-block px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-xs font-semibold">
            Badge
          </span>
        </div>
      </div>
    </div>
  );
};

export default TailwindTest;
