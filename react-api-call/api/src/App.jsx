const App = () => {
  const callUser = async () => {
    try {
      const response = await fetch("http://localhost:8000/get-users");
      const data = await response.json();
      console.log("User Data:", data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const callLang = async () => {
    try {
      const response = await fetch("http://localhost:8000/get-language");
      const data = await response.json();
      console.log("Language Data:", data);
    } catch (error) {
      console.error("Error fetching languages:", error);
    }
  };

  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen">
      <div className="text-center space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">🌐 API Caller</h1>

        <div className="space-x-4">
          <button
            onClick={callUser}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
          >
            Call User
          </button>

          <button
            onClick={callLang}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
          >
            Call Languages
          </button>
        </div>

        <div className="bg-white shadow p-4 rounded-lg">
          <p className="text-lg font-medium text-gray-800">
            ✅ Data loaded. Open your browser console (press <kbd>F12</kbd>) to
            view the result.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
