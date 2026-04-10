
export default function LoginPage() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-gray-100">
      <div className="bg-blue-100 flex items-center justify-center p-10">
        <h1 className="text-4xl font-bold text-blue-700 text-center">
          Welcome Back
        </h1>
      </div>

      <div className="flex items-center justify-center p-10">
        <div className="bg-white p-8 rounded-3xl shadow-lg w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">Login</h2>
          <input type="email" placeholder="Email" className="w-full p-3 border rounded-xl mb-4" />
          <input type="password" placeholder="Password" className="w-full p-3 border rounded-xl mb-4" />
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl">
            Login
          </button>
        </div>
      </div>
    </div>
  );
}