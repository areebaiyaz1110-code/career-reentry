import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function LandingPage() {
  const features = [
    {
      title: 'Resume Analysis',
      description: 'Get ATS scores, missing skills, and improvement suggestions for your resume.',
      icon: '📄',
    },
    {
      title: 'Career Roadmaps',
      description: 'Receive a personalized roadmap based on your target career role.',
      icon: '🛤️',
    },
    {
      title: 'Mock Interviews',
      description: 'Practice interview questions and receive AI-powered feedback.',
      icon: '🎤',
    },
    {
      title: 'Skill Recommendations',
      description: 'Discover courses and skills you need to restart your career confidently.',
      icon: '📚',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-purple-50 text-gray-800">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-blue-700">Career Re-entry</h1>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-blue-600 transition">Features</a>
          <a href="#about" className="hover:text-blue-600 transition">About</a>
          <a href="#testimonials" className="hover:text-blue-600 transition">Testimonials</a>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
          Login
        </button>
      </nav>

      <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
        <div>
          <p className="text-blue-600 font-semibold mb-4 uppercase tracking-wide">
            Restart Your Journey
          </p>
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Restart Your Career with Confidence
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            A smart platform designed to help women return to work after a career break through resume analysis, personalized roadmaps, mock interviews, and skill recommendations.
          </p>
          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl shadow-md hover:bg-blue-700 transition">
              Get Started <FaArrowRight className="inline ml-2" /></button>
            <button className="border border-gray-300 px-6 py-3 rounded-2xl hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl p-8 flex items-center justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Women working"
            className="rounded-2xl w-full h-[400px] object-cover"
          />
        </motion.div>
      </section>

      <section id="features" className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold mb-4">Our Features</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need in one place to rebuild your confidence and return to work successfully.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="bg-blue-100 py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">Why This Platform Matters</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            Returning to work after a career break can feel overwhelming. This platform helps users identify missing skills, prepare for interviews, improve resumes, and follow a structured path back into professional life.
          </p>
        </div>
      </section>

      <section id="testimonials" className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold mb-4">Success Stories</h3>
          <p className="text-gray-600">See how this platform can help people restart their careers.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            'The roadmap feature helped me understand exactly what skills I needed before applying again.',
            'The mock interviews improved my confidence and communication skills a lot.',
            'The resume analysis showed me what was missing and helped me improve my ATS score.',
          ].map((quote, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 shadow-md">
              <p className="text-gray-600 italic mb-4">“{quote}”</p>
              <h5 className="font-semibold">User {index + 1}</h5>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-8 px-8 mt-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <h4 className="text-xl font-semibold">Career Re-entry Platform</h4>
          <p className="text-sm text-gray-400">
            Helping women return to work with confidence.
          </p>
        </div>
      </footer>
    </div>
  );
}
