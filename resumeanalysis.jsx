export default function ResumeAnalysis() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Resume Analysis</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Upload Resume</h2>
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center text-gray-500">
            Drag and Drop Resume Here
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Analysis Results</h2>
          <p>ATS Score: 82%</p>
          <p>Missing Skills: Excel, Communication, Leadership</p>
          <p>Suggestions: Add more measurable achievements.</p>
        </div>
      </div>
    </div>
  );
}

