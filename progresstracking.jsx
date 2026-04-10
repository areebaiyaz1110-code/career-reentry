
export default function ProgressTracking() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Progress Tracking</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-md">
          <h2 className="font-semibold">Weekly Streak</h2>
          <p className="text-3xl font-bold text-blue-600">7 Days</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md">
          <h2 className="font-semibold">Interviews Completed</h2>
          <p className="text-3xl font-bold text-blue-600">5</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md">
          <h2 className="font-semibold">Resume Improvements</h2>
          <p className="text-3xl font-bold text-blue-600">3</p>
        </div>
      </div>
    </div>
  );
}
