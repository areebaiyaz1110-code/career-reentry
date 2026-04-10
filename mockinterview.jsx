
export default function MockInterview() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Mock Interview</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-6 shadow-md">
          <h2 className="text-xl font-semibold mb-4">Question</h2>
          <p>Tell us about yourself.</p>
          <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl">
            Next Question
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md">
          <h2 className="text-xl font-semibold mb-4">Results</h2>
          <p>Confidence Score: 80%</p>
          <p>Communication Score: 75%</p>
          <p>Technical Score: 70%</p>
        </div>
      </div>
    </div>
  );
}
