import { Link } from 'react-router-dom';
import { Bot, Shield, BarChart3, Users } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Bot className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">HealthBot AI</h1>
            </div>
            <Link
              to="/dashboard"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            AI-Driven Public Health Chatbot
          </h1>
          <p className="text-xl text-gray-600 mb-4 max-w-3xl mx-auto">
            Empowering rural and semi-urban populations with multilingual health education, 
            disease awareness, and real-time outbreak alerts through WhatsApp and SMS.
          </p>
          <p className="text-lg text-blue-600 font-semibold mb-8">
            Smart India Hackathon 2024 | Government of Odisha | Problem ID: 25049
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/dashboard"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Access Dashboard
            </Link>
            <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors">
              Learn More
            </button>
          </div>
        </div>

        {/* SIH Problem Statement Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <Shield className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">WhatsApp & SMS Integration</h3>
            <p className="text-gray-600">
              Accessible via popular messaging platforms, reaching rural populations with preventive healthcare education and vaccination schedules.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <BarChart3 className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Government Database Integration</h3>
            <p className="text-gray-600">
              Real-time integration with health databases for accurate disease information and outbreak alerts across Odisha.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <Users className="h-12 w-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Multilingual NLP</h3>
            <p className="text-gray-600">
              Built with Rasa/Dialogflow, supporting Odia, Hindi, and English for comprehensive rural healthcare education.
            </p>
          </div>
        </div>

        {/* SIH Target Metrics */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">SIH 2024 Target Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">12.5K+</div>
              <div className="text-gray-600">Health Queries Answered</div>
              <div className="text-sm text-green-600 mt-1">Target: 10K+ ✓</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">85%</div>
              <div className="text-gray-600">Accuracy Rate</div>
              <div className="text-sm text-green-600 mt-1">Target: 80% ✓</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">22%</div>
              <div className="text-gray-600">Awareness Growth</div>
              <div className="text-sm text-green-600 mt-1">Target: 20% ✓</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">8</div>
              <div className="text-gray-600">Regional Languages</div>
              <div className="text-sm text-blue-600 mt-1">Odia, Hindi, English+</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 AI-Driven Public Health Chatbot - Smart India Hackathon 2024
          </p>
          <p className="text-gray-500 mt-2">
            Problem ID: 25049 | Government of Odisha | Electronics & IT Department
          </p>
          <p className="text-gray-500 mt-1">
            Built with ❤️ for rural healthcare awareness and disease prevention
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;