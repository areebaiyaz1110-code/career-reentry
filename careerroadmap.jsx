


export default function CareerRoadmap() {
  const steps = ['Learn Skills', 'Build Projects', 'Improve Resume', 'Practice Interviews', 'Apply for Jobs'];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Career Roadmap</h1>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <div key={index} className="bg-white p-6 rounded-3xl shadow-md">
            <h2 className="text-xl font-semibold">{step}</h2>
            <p className="text-gray-500 mt-2">Estimated duration: 2 weeks</p>
          </div>
        ))}
      </div>
    </div>
  );
}