import { useState } from "react";
import API from "../api/axiosConfig";

const AddVitals = () => {
  const [form, setForm] = useState({ 
    bp: "", 
    sugar: "", 
    weight: "", 
    notes: "",
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5)
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    // BP validation (format: 120/80)
    if (form.bp && !/^\d{2,3}\/\d{2,3}$/.test(form.bp)) {
      newErrors.bp = "Please enter BP in format: 120/80";
    }
    
    // Sugar validation (reasonable range)
    if (form.sugar && (form.sugar < 20 || form.sugar > 1000)) {
      newErrors.sugar = "Please enter a valid sugar level (20-1000 mg/dL)";
    }
    
    // Weight validation (reasonable range)
    if (form.weight && (form.weight < 10 || form.weight > 300)) {
      newErrors.weight = "Please enter a valid weight (10-300 kg)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await API.post("/vitals", {
        ...form,
        timestamp: new Date(`${form.date}T${form.time}`).toISOString()
      });
      alert("Vitals recorded successfully! 📊");
      setForm({ 
        bp: "", 
        sugar: "", 
        weight: "", 
        notes: "",
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5)
      });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save vitals");
    } finally {
      setLoading(false);
    }
  };

  const getBPCategory = (bp) => {
    if (!bp) return null;
    const [systolic, diastolic] = bp.split('/').map(Number);
    
    if (systolic < 90 || diastolic < 60) return { category: "Low", color: "text-blue-600" };
    if (systolic < 120 && diastolic < 80) return { category: "Normal", color: "text-green-600" };
    if (systolic < 130 && diastolic < 80) return { category: "Elevated", color: "text-yellow-600" };
    if (systolic < 140 || diastolic < 90) return { category: "High Stage 1", color: "text-orange-600" };
    return { category: "High Stage 2", color: "text-red-600" };
  };

  const getSugarCategory = (sugar) => {
    if (!sugar) return null;
    const sugarValue = Number(sugar);
    
    if (sugarValue < 70) return { category: "Low", color: "text-blue-600" };
    if (sugarValue < 100) return { category: "Normal", color: "text-green-600" };
    if (sugarValue < 126) return { category: "Prediabetes", color: "text-yellow-600" };
    return { category: "Diabetes Range", color: "text-red-600" };
  };

  const bpInfo = getBPCategory(form.bp);
  const sugarInfo = getSugarCategory(form.sugar);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Record Your Vitals
          </h1>
          <p className="text-gray-600">
            Track your health measurements regularly
          </p>
        </div>

        {/* Vitals Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <form onSubmit={handleSubmit}>
            {/* Date and Time */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Blood Pressure */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blood Pressure
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="bp"
                  placeholder="e.g., 120/80"
                  value={form.bp}
                  onChange={handleChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    errors.bp ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {form.bp && bpInfo && (
                  <div className={`absolute right-3 top-1/2 transform -translate-y-1/2 text-sm font-medium ${bpInfo.color}`}>
                    {bpInfo.category}
                  </div>
                )}
              </div>
              {errors.bp && (
                <p className="text-red-500 text-sm mt-1">{errors.bp}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Enter as systolic/diastolic (e.g., 120/80)
              </p>
            </div>

            {/* Sugar Level */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blood Sugar Level
              </label>
              <div className="relative">
                <input
                  type="number"
                  name="sugar"
                  placeholder="e.g., 95"
                  value={form.sugar}
                  onChange={handleChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    errors.sugar ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  mg/dL
                </div>
                {form.sugar && sugarInfo && (
                  <div className={`text-sm font-medium mt-1 ${sugarInfo.color}`}>
                    {sugarInfo.category}
                  </div>
                )}
              </div>
              {errors.sugar && (
                <p className="text-red-500 text-sm mt-1">{errors.sugar}</p>
              )}
            </div>

            {/* Weight */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Weight
              </label>
              <div className="relative">
                <input
                  type="number"
                  name="weight"
                  placeholder="e.g., 70"
                  value={form.weight}
                  onChange={handleChange}
                  step="0.1"
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                    errors.weight ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  kg
                </div>
              </div>
              {errors.weight && (
                <p className="text-red-500 text-sm mt-1">{errors.weight}</p>
              )}
            </div>

            {/* Notes */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (Optional)
              </label>
              <textarea
                name="notes"
                placeholder="How are you feeling? Any symptoms? Medication notes..."
                value={form.notes}
                onChange={handleChange}
                rows="3"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-200 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Saving Vitals...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Save Vitals Record</span>
                </div>
              )}
            </button>
          </form>
        </div>

        {/* Quick Tips */}
        <div className="bg-blue-50 rounded-2xl p-6 mt-6">
          <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Health Tracking Tips
          </h3>
          <ul className="text-sm text-blue-700 space-y-2">
            <li>• Measure BP at the same time daily for consistency</li>
            <li>• Check sugar levels before meals and bedtime</li>
            <li>• Weigh yourself in the morning after using the bathroom</li>
            <li>• Note any symptoms or medication changes</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddVitals;