
export default function Dashboard() {
  const cards = [
    { title: 'Resume Score', value: '85%' },
    { title: 'Interview Score', value: '78%' },
    { title: 'Skills Completed', value: '12' },
    { title: 'Recommended Courses', value: '5' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-white shadow-lg p-6 hidden md:block">
        <h2 className="text-2xl font-bold text-blue-700 mb-8">Dashboard</h2>
        <ul className="space-y-4 text-gray-700">
          <li>Home</li>
          <li>Resume Analysis</li>
          <li>Career Roadmap</li>
          <li>Mock Interview</li>
          <li>Progress</li>
          <li>Profile</li>
        </ul>
      </aside>

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Welcome Back</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div key={index} className="bg-white p-6 rounded-3xl shadow-md">
              <h3 className="text-gray-500 mb-2">{card.title}</h3>
              <p className="text-3xl font-bold text-blue-600">{card.value}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
