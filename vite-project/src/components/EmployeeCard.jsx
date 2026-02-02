import React from "react";

const EmployeeCard = ({
  id,
  name,
  age,
  salary,
  initials,
  onDelete,
  onSelect,
  isSelected,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="border-2 border-gray-600 rounded-2xl p-2 cursor-pointer"
    >
      <div className="flex items-center gap-4 ">
        <div className="w-28 h-28 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold">
          {initials}
        </div>
        <div>
          <h3 className="text-lg font-bold">{name}</h3>
          <p className="text-gray-600 text-sm">Age: {age}</p>
          <p className="text-gray-600 text-sm">Salary: ${salary}</p>
        </div>
      </div>

      {/* <!-- Action Buttons --> */}
      <div className="flex justify-between mt-4">
        <button
          onClick={(e) => {
            e.stopPropagation(); // ✅ prevent card click
            alert("Edit clicked"); // placeholder
          }}
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 cursor-pointer"
        >
          Edit
        </button>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation(); // ✅ prevent card click
            onDelete(id);
          }}
        >
          Delete
        </button>
      </div>

      {/* <!-- Bonus: Checkbox for multi-select --> */}
      <div className="mt-2">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => {
              e.stopPropagation(); // ✅ prevent card click
              onSelect(id);
            }}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded"
          />
          Select for bulk delete
        </label>
      </div>
    </div>
  );
};

export default EmployeeCard;
