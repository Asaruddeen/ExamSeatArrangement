const RoomTable = ({ rooms = [], onDelete, darkMode }) => {
  return (
    <div className={`rounded-lg border ${
      darkMode ? 'border-gray-700' : 'border-gray-200'
    } overflow-auto`}>
      {rooms.length === 0 ? (
        <div className={`p-8 text-center ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          No rooms found. Please add a room to get started.
        </div>
      ) : (
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className={`${
            darkMode ? 'bg-gray-800' : 'bg-gray-100'
          } sticky top-0`}>
            <tr>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Room Number
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Floor
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Capacity
              </th>
              <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className={`divide-y divide-gray-200 dark:divide-gray-700 ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            {rooms.map((room) => (
              <tr key={room._id} className={`${
                darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
              }`}>
                <td className={`px-6 py-4 whitespace-nowrap ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {room.roomNumber}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {room.floorNumber}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {room.seats}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => onDelete(room._id)}
                    className={`text-red-600 hover:text-red-900 ${
                      darkMode ? 'hover:text-red-400' : ''
                    }`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RoomTable;