import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend, Filler);

const VitalsTimeline = () => {
  const [vitals, setVitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("all"); // all, week, month, 3months
  const [selectedMetric, setSelectedMetric] = useState("all"); // all, sugar, weight, bp

  useEffect(() => {
    const fetchVitals = async () => {
      try {
        setLoading(true);
        const res = await API.get("/vitals/my-vitals");
        setVitals(res.data);
      } catch (error) {
        console.error(error);
        alert("Failed to load vitals");
      } finally {
        setLoading(false);
      }
    };
    fetchVitals();
  }, []);

  const filterVitalsByTimeRange = (vitalsData) => {
    const now = new Date();
    const filtered = vitalsData.filter(v => {
      const vitalDate = new Date(v.createdAt);
      switch (timeRange) {
        case "week":
          return vitalDate > new Date(now.setDate(now.getDate() - 7));
        case "month":
          return vitalDate > new Date(now.setMonth(now.getMonth() - 1));
        case "3months":
          return vitalDate > new Date(now.setMonth(now.getMonth() - 3));
        default:
          return true;
      }
    });
    return filtered.reverse(); // Show oldest first for charts
  };

  const filteredVitals = filterVitalsByTimeRange(vitals);

  const getBPCategory = (bp) => {
    if (!bp) return { category: "-", color: "text-gray-500", bgColor: "bg-gray-100" };
    const [systolic, diastolic] = bp.split('/').map(Number);
    
    if (systolic < 90 || diastolic < 60) return { category: "Low", color: "text-blue-600", bgColor: "bg-blue-100" };
    if (systolic < 120 && diastolic < 80) return { category: "Normal", color: "text-green-600", bgColor: "bg-green-100" };
    if (systolic < 130 && diastolic < 80) return { category: "Elevated", color: "text-yellow-600", bgColor: "bg-yellow-100" };
    if (systolic < 140 || diastolic < 90) return { category: "High Stage 1", color: "text-orange-600", bgColor: "bg-orange-100" };
    return { category: "High Stage 2", color: "text-red-600", bgColor: "bg-red-100" };
  };

  const getSugarCategory = (sugar) => {
    if (!sugar) return { category: "-", color: "text-gray-500", bgColor: "bg-gray-100" };
    const sugarValue = Number(sugar);
    
    if (sugarValue < 70) return { category: "Low", color: "text-blue-600", bgColor: "bg-blue-100" };
    if (sugarValue < 100) return { category: "Normal", color: "text-green-600", bgColor: "bg-green-100" };
    if (sugarValue < 126) return { category: "Prediabetes", color: "text-yellow-600", bgColor: "bg-yellow-100" };
    return { category: "Diabetes", color: "text-red-600", bgColor: "bg-red-100" };
  };

  // Prepare data for charts
  const dates = filteredVitals.map((v) => new Date(v.createdAt).toLocaleDateString());
  
  const chartData = {
    labels: dates,
    datasets: [
      ...(selectedMetric === "all" || selectedMetric === "sugar" ? [{
        label: "Blood Sugar (mg/dL)",
        data: filteredVitals.map((v) => v.sugar),
        borderColor: "rgb(239, 68, 68)",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        tension: 0.4,
        fill: true,
        borderWidth: 3,
        pointBackgroundColor: "rgb(239, 68, 68)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      }] : []),
      ...(selectedMetric === "all" || selectedMetric === "weight" ? [{
        label: "Weight (kg)",
        data: filteredVitals.map((v) => v.weight),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        tension: 0.4,
        fill: true,
        borderWidth: 3,
        pointBackgroundColor: "rgb(59, 130, 246)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        yAxisID: 'y1',
      }] : [])
    ],
  };

  const chartOptions = {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '600'
          }
        }
      },
      title: {
        display: true,
        text: 'Health Trends Over Time',
        font: {
          size: 16,
          weight: 'bold'
        },
        padding: 20
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1f2937',
        bodyColor: '#374151',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += context.parsed.y + (label.includes('Sugar') ? ' mg/dL' : ' kg');
            }
            return label;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          maxRotation: 45,
        }
      },
      y: {
        type: 'linear',
        display: selectedMetric !== 'weight',
        position: 'left',
        title: {
          display: true,
          text: 'Blood Sugar (mg/dL)'
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        }
      },
      y1: {
        type: 'linear',
        display: selectedMetric !== 'sugar',
        position: 'right',
        title: {
          display: true,
          text: 'Weight (kg)'
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
    maintainAspectRatio: false
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading your health data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Health Timeline
          </h1>
          <p className="text-gray-600">
            Track your vital signs and monitor your health progress
          </p>
        </div>

        {/* Stats Cards */}
        {vitals.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">{vitals.length}</div>
              <div className="text-sm text-gray-600">Total Records</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {filteredVitals.length}
              </div>
              <div className="text-sm text-gray-600">Showing</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">
                {new Date(Math.min(...vitals.map(v => new Date(v.createdAt)))).toLocaleDateString()}
              </div>
              <div className="text-sm text-gray-600">First Record</div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-2xl font-bold text-orange-600 mb-2">
                {new Date(Math.max(...vitals.map(v => new Date(v.createdAt)))).toLocaleDateString()}
              </div>
              <div className="text-sm text-gray-600">Latest Record</div>
            </div>
          </div>
        )}

        {vitals.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Health Data Yet</h3>
            <p className="text-gray-500 mb-6">
              Start tracking your vital signs to see your health timeline
            </p>
            <a
              href="/add-vitals"
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Your First Vitals</span>
            </a>
          </div>
        ) : (
          <>
            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex flex-wrap gap-3">
                  <select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="all">All Time</option>
                    <option value="week">Last Week</option>
                    <option value="month">Last Month</option>
                    <option value="3months">Last 3 Months</option>
                  </select>

                  <select
                    value={selectedMetric}
                    onChange={(e) => setSelectedMetric(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="all">All Metrics</option>
                    <option value="sugar">Blood Sugar Only</option>
                    <option value="weight">Weight Only</option>
                  </select>
                </div>

                <div className="text-sm text-gray-600">
                  Showing {filteredVitals.length} of {vitals.length} records
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="h-80">
                <Line data={chartData} options={chartOptions} />
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-800">Detailed Records</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date & Time
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Blood Pressure
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Blood Sugar
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Weight
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredVitals.map((vital) => {
                      const bpInfo = getBPCategory(vital.bp);
                      const sugarInfo = getSugarCategory(vital.sugar);
                      
                      return (
                        <tr key={vital._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {new Date(vital.createdAt).toLocaleDateString()}
                            </div>
                            <div className="text-sm text-gray-500">
                              {new Date(vital.createdAt).toLocaleTimeString()}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium">{vital.bp || "-"}</span>
                              {vital.bp && (
                                <span className={`text-xs px-2 py-1 rounded-full ${bpInfo.bgColor} ${bpInfo.color}`}>
                                  {bpInfo.category}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium">{vital.sugar || "-"}</span>
                              {vital.sugar && (
                                <span className={`text-xs px-2 py-1 rounded-full ${sugarInfo.bgColor} ${sugarInfo.color}`}>
                                  {sugarInfo.category}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {vital.weight ? `${vital.weight} kg` : "-"}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900 max-w-xs truncate">
                              {vital.notes || "-"}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VitalsTimeline;