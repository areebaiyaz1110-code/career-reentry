
export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8">Profile Settings</h1>

      <div className="bg-white rounded-3xl shadow-md p-8 max-w-3xl">
        <input type="text" placeholder="Full Name" className="w-full p-3 border rounded-xl mb-4" />
        <input type="text" placeholder="Education" className="w-full p-3 border rounded-xl mb-4" />
        <input type="text" placeholder="Work Experience" className="w-full p-3 border rounded-xl mb-4" />
        <input type="text" placeholder="Career Goal" className="w-full p-3 border rounded-xl mb-4" />
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl">
          Save Changes
        </button>
      </div>
    </div>
  );
}

