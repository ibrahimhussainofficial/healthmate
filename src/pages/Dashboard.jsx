import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axiosConfig";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalReports: 0,
    totalVitals: 0,
    recentActivity: 0,
    healthScore: 0
  });
  const [recentReports, setRecentReports] = useState([]);
  const [recentVitals, setRecentVitals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch reports
      const reportsRes = await API.get("/upload/my-files");
      const reports = reportsRes.data || [];
      
      // Fetch vitals
      const vitalsRes = await API.get("/vitals/my-vitals");
      const vitals = vitalsRes.data || [];

      setStats({
        totalReports: reports.length,
        totalVitals: vitals.length,
        recentActivity: reports.slice(0, 5).length + vitals.slice(0, 5).length,
        healthScore: calculateHealthScore(vitals)
      });

      setRecentReports(reports.slice(0, 3));
      setRecentVitals(vitals.slice(0, 3));
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateHealthScore = (vitals) => {
    if (vitals.length === 0) return 0;
    
    // Simple health score calculation based on recent vitals
    const recentVitals = vitals.slice(0, 5);
    let score = 75; // Base score
    
    recentVitals.forEach(vital => {
      if (vital.bp) {
        const [systolic] = vital.bp.split('/').map(Number);
        if (systolic >= 120 && systolic <= 130) score += 5;
        else if (systolic > 130) score -= 5;
      }
      if (vital.sugar) {
        const sugar = Number(vital.sugar);
        if (sugar >= 80 && sugar <= 120) score += 5;
        else if (sugar > 120) score -= 5;
      }
    });
    
    return Math.max(0, Math.min(100, score));
  };

  const getHealthStatus = (score) => {
    if (score >= 80) return { status: "Excellent", color: "text-green-600", bg: "bg-green-100" };
    if (score >= 60) return { status: "Good", color: "text-blue-600", bg: "bg-blue-100" };
    if (score >= 40) return { status: "Fair", color: "text-yellow-600", bg: "bg-yellow-100" };
    return { status: "Needs Attention", color: "text-red-600", bg: "bg-red-100" };
  };

  const healthStatus = getHealthStatus(stats.healthScore);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading your health dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
                Welcome back, {user?.name || "User"}! 👋
              </h1>
              <p className="text-gray-600 text-lg">
                Here's your health overview for today
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-full ${healthStatus.bg} ${healthStatus.color} font-semibold`}>
                Health: {healthStatus.status}
              </div>
              <div className="text-sm text-gray-500">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Health Score Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 text-sm font-semibold">Health Score</h3>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-lg">❤️</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-2">{stats.healthScore}</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-1000"
                style={{ width: `${stats.healthScore}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Based on recent vital readings</p>
          </div>

          {/* Reports Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 text-sm font-semibold">Medical Reports</h3>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-lg">📋</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-2">{stats.totalReports}</div>
            <p className="text-sm text-gray-600">Total uploaded reports</p>
          </div>

          {/* Vitals Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 text-sm font-semibold">Vital Records</h3>
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 text-lg">📊</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-2">{stats.totalVitals}</div>
            <p className="text-sm text-gray-600">Vital measurements tracked</p>
          </div>

          {/* Activity Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 text-sm font-semibold">Recent Activity</h3>
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-orange-600 text-lg">⚡</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-2">{stats.recentActivity}</div>
            <p className="text-sm text-gray-600">Last 5 activities</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => navigate("/upload")}
                className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-all duration-200 group border border-green-200"
              >
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-white text-lg">📤</span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-800">Upload Report</div>
                  <div className="text-sm text-gray-600">Add medical documents</div>
                </div>
              </button>

              <button
                onClick={() => navigate("/add-vitals")}
                className="flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all duration-200 group border border-blue-200"
              >
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-white text-lg">❤️</span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-800">Add Vitals</div>
                  <div className="text-sm text-gray-600">Record measurements</div>
                </div>
              </button>

              <button
                onClick={() => navigate("/my-reports")}
                className="flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-xl transition-all duration-200 group border border-purple-200"
              >
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-white text-lg">📑</span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-800">View Reports</div>
                  <div className="text-sm text-gray-600">See all documents</div>
                </div>
              </button>

              <button
                onClick={() => navigate("/vitals-timeline")}
                className="flex items-center space-x-3 p-4 bg-orange-50 hover:bg-orange-100 rounded-xl transition-all duration-200 group border border-orange-200"
              >
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-white text-lg">📈</span>
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-800">Health Timeline</div>
                  <div className="text-sm text-gray-600">Track progress</div>
                </div>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Recent Activity
            </h2>
            <div className="space-y-4">
              {recentReports.length === 0 && recentVitals.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p>No recent activity</p>
                  <p className="text-sm">Start by uploading a report or adding vitals</p>
                </div>
              ) : (
                <>
                  {recentReports.map((report, index) => (
                    <div key={report._id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600">📄</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">{report.fileName}</div>
                        <div className="text-sm text-gray-500">
                          Uploaded {new Date(report.uploadedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                  {recentVitals.map((vital, index) => (
                    <div key={vital._id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600">❤️</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">
                          Vitals recorded {vital.bp && `BP: ${vital.bp}`} {vital.sugar && `Sugar: ${vital.sugar}`}
                        </div>
                        <div className="text-sm text-gray-500">
                          {new Date(vital.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Health Tips */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Health Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <div className="text-green-600 font-semibold mb-2">💧 Stay Hydrated</div>
              <p className="text-sm text-gray-700">Drink at least 8 glasses of water daily for optimal health.</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <div className="text-blue-600 font-semibold mb-2">📝 Regular Checkups</div>
              <p className="text-sm text-gray-700">Monitor your vitals regularly and consult your doctor.</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
              <div className="text-purple-600 font-semibold mb-2">⚖️ Balanced Diet</div>
              <p className="text-sm text-gray-700">Maintain a balanced diet with fruits, vegetables, and proteins.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;