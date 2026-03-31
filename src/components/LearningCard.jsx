import React from "react";

export const LearningCard = () => {
  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="bg-white p-5 rounded-lg shadow border">
            <h2 className="text-xl font-bold mb-2">Typography</h2>
            <p className="text-gray-700">
              Utilities for controlling font size (e.g., text-xs, text-sm,
              text-base).
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow border">
            <h2 className="text-xl font-bold mb-2">Colors</h2>
            <p className="text-gray-700">
              Background and text colors (e.g., bg-red-500, text-blue-500).
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow border">
            <h2 className="text-xl font-bold mb-2">Layout</h2>
            <p className="text-gray-700">
              Classes like flex, grid, container help structure pages.
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow border">
            <h2 className="text-xl font-bold mb-2">Spacing</h2>
            <p className="text-gray-700">
              Margin and padding utilities (e.g., m-4, p-6, space-y-4).
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow border">
            <h2 className="text-xl font-bold mb-2">Effects</h2>
            <p className="text-gray-700">
              Shadows, opacity, and transitions (e.g., shadow-lg, opacity-50,
              transition-all).
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
