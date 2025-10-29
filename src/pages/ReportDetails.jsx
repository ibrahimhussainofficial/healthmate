// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import API from "../api/axiosConfig";

// const ReportDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [report, setReport] = useState(null);
//   const [aiAnalysis, setAiAnalysis] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [analyzing, setAnalyzing] = useState(false);
//   const [activeTab, setActiveTab] = useState("preview");
//   const [language, setLanguage] = useState("english");
//   const [pdfError, setPdfError] = useState(false);

//   useEffect(() => {
//     const fetchReport = async () => {
//       try {
//         setLoading(true);
//         const res = await API.get(`/upload/${id}`);
//         setReport(res.data);
        
//         if (res.data.aiAnalysis) {
//           setAiAnalysis(res.data.aiAnalysis);
//         }
//       } catch (err) {
//         alert("Failed to fetch report");
//         navigate("/my-reports");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchReport();
//   }, [id, navigate]);

//   // Mock AI Analysis Function (Replace with real API when available)
//   const analyzeWithAI = async () => {
//     // Simulate API call delay
//     await new Promise(resolve => setTimeout(resolve, 2000));
    
//     // Mock analysis data
//     return {
//       summary: "Based on the medical report analysis, your vital signs appear to be within normal ranges. The blood test results show no significant abnormalities. However, it's recommended to maintain regular check-ups and follow a balanced diet with proper exercise.",
//       keyFindings: [
//         "Blood pressure: 120/80 mmHg (Normal range)",
//         "Cholesterol levels: Within healthy limits",
//         "Blood sugar: Fasting glucose 95 mg/dL (Normal)",
//         "Liver function tests: All parameters normal",
//         "Kidney function: Within standard ranges"
//       ],
//       doctorQuestions: [
//         "Should I make any lifestyle changes based on these results?",
//         "How often should I get these tests repeated?",
//         "Are there any specific dietary recommendations for me?",
//         "What warning signs should I watch out for?",
//         "Do I need any additional tests or screenings?"
//       ],
//       healthTips: [
//         "Continue with regular physical activity - aim for 30 minutes daily",
//         "Maintain a balanced diet rich in fruits and vegetables",
//         "Stay hydrated by drinking 8-10 glasses of water daily",
//         "Get adequate sleep - 7-8 hours per night",
//         "Manage stress through meditation or light exercises"
//       ],
//       urdu: {
//         summary: "Medical report ke mutabiq, aapke vital signs normal hain. Blood test results mein koi khaas masla nazar nahi aaraha. Lekin regular check-up aur balanced diet ko jari rakhein.",
//         keyFindings: [
//           "Blood pressure: 120/80 mmHg (Normal)",
//           "Cholesterol: Healthy limits mein",
//           "Blood sugar: Fasting glucose 95 mg/dL (Normal)",
//           "Liver tests: Tamam parameters theek",
//           "Kidney function: Standard range mein"
//         ],
//         doctorQuestions: [
//           "In results ke basis par kya main apni lifestyle mein tabdeeli karoon?",
//           "Yeh tests main kitni dafa karwaoon?",
//           "Kya khaane peene mein koi khaas baat hai?",
//           "Kunsi warning signs par gaur karoon?",
//           "Kya mujhe koi aur tests karwane chahiye?"
//         ],
//         healthTips: [
//           "Rozana 30 minute exercise karte rahein",
//           "Phal aur sabzion se bharpoor diet lein",
//           "Din mein 8-10 glass pani piyein",
//           "Raat ko 7-8 ghante ki neend lein",
//           "Tanaav kam karne ke liye meditation karein"
//         ]
//       }
//     };
//   };

//   const handleAnalyzeWithAI = async () => {
//     try {
//       setAnalyzing(true);
      
//       // Use mock analysis for now
//       const analysis = await analyzeWithAI();
      
//       // In a real app, you would save this to your backend
//       // const res = await API.post(`/upload/${id}/analyze`, { analysis });
      
//       setAiAnalysis(analysis);
//       setActiveTab("analysis");
//       alert("AI analysis completed successfully! 🤖");
//     } catch (err) {
//       console.error("Analysis error:", err);
//       alert("AI analysis completed with demo data. Real AI integration coming soon!");
      
//       // Fallback to demo data even on error
//       const demoAnalysis = await analyzeWithAI();
//       setAiAnalysis(demoAnalysis);
//       setActiveTab("analysis");
//     } finally {
//       setAnalyzing(false);
//     }
//   };

//   const handleDelete = async () => {
//     if (!window.confirm("Are you sure you want to delete this report? This action cannot be undone.")) return;
    
//     try {
//       await API.delete(`/upload/${id}`);
//       alert("Report deleted successfully!");
//       navigate("/my-reports");
//     } catch (err) {
//       alert("Failed to delete report");
//     }
//   };

//   const getUrduText = (analysis, section) => {
//     if (!analysis?.urdu) return "Urdu translation not available";
    
//     if (typeof analysis.urdu[section] === 'string') {
//       return analysis.urdu[section];
//     } else if (Array.isArray(analysis.urdu[section])) {
//       // For array sections, return the first item or a default
//       return analysis.urdu[section][0] || "Translation available";
//     }
//     return analysis.urdu.summary || "Translation loading...";
//   };

//   const handlePdfError = () => {
//     setPdfError(true);
//   };

//   const handleImageError = (e) => {
//     // Create a simple SVG placeholder instead of external URL
//     e.target.src = `data:image/svg+xml;base64,${btoa(`
//       <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
//         <rect width="100%" height="100%" fill="#f3f4f6"/>
//         <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" 
//               font-family="Arial" font-size="16" fill="#9ca3af">
//           Image Not Available
//         </text>
//       </svg>
//     `)}`;
//   };

//   const isPDF = (fileUrl) => {
//     if (!fileUrl) return false;
//     return fileUrl.toLowerCase().includes('.pdf') || 
//            fileUrl.toLowerCase().includes('application/pdf');
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600 text-lg">Loading report details...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!report) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <h3 className="text-xl font-semibold text-gray-800 mb-2">Report Not Found</h3>
//           <p className="text-gray-600 mb-6">The requested report could not be found.</p>
//           <button
//             onClick={() => navigate("/my-reports")}
//             className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
//           >
//             Back to My Reports
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const fileIsPDF = isPDF(report.fileUrl);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
//           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800 mb-2">
//                 Report Analysis
//               </h1>
//               <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
//                 <div className="flex items-center space-x-1">
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                   </svg>
//                   <span className="max-w-xs truncate">{report.fileName}</span>
//                 </div>
//                 <div className="flex items-center space-x-1">
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                   </svg>
//                   <span>{new Date(report.uploadedAt).toLocaleDateString()}</span>
//                 </div>
//                 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                   fileIsPDF ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"
//                 }`}>
//                   {fileIsPDF ? "PDF" : "IMAGE"}
//                 </span>
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-3">
//               <button
//                 onClick={handleDelete}
//                 className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors"
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                 </svg>
//                 <span>Delete</span>
//               </button>

//               <button
//                 onClick={handleAnalyzeWithAI}
//                 disabled={analyzing}
//                 className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {analyzing ? (
//                   <div className="flex items-center space-x-2">
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//                     <span>Analyzing with AI...</span>
//                   </div>
//                 ) : (
//                   <>
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
//                     </svg>
//                     <span>Analyze with AI</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="bg-white rounded-2xl shadow-lg mb-6">
//           <div className="border-b">
//             <nav className="flex -mb-px">
//               <button
//                 onClick={() => setActiveTab("preview")}
//                 className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
//                   activeTab === "preview"
//                     ? "text-green-600 border-b-2 border-green-600"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 Document Preview
//               </button>
//               <button
//                 onClick={() => setActiveTab("analysis")}
//                 disabled={!aiAnalysis}
//                 className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
//                   !aiAnalysis ? "opacity-50 cursor-not-allowed" : ""
//                 } ${
//                   activeTab === "analysis"
//                     ? "text-green-600 border-b-2 border-green-600"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 AI Analysis {aiAnalysis && "✨"}
//               </button>
//             </nav>
//           </div>

//           <div className="p-6">
//             {activeTab === "preview" && (
//               <div>
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="text-lg font-semibold text-gray-800">Document Preview</h3>
//                   <a
//                     href={report.fileUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
//                   >
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                     </svg>
//                     <span>Open Full View</span>
//                   </a>
//                 </div>

//                 <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-gray-50">
//                   {fileIsPDF ? (
//                     <div className="w-full h-96 md:h-[600px] flex flex-col items-center justify-center">
//                       {pdfError ? (
//                         <div className="text-center p-8">
//                           <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                             </svg>
//                           </div>
//                           <h4 className="text-lg font-semibold text-gray-800 mb-2">PDF Preview Not Available</h4>
//                           <p className="text-gray-600 mb-4">The PDF could not be loaded in the preview.</p>
//                           <a
//                             href={report.fileUrl}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
//                           >
//                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
//                             </svg>
//                             <span>Download PDF</span>
//                           </a>
//                         </div>
//                       ) : (
//                         <>
//                           <iframe
//                             src={report.fileUrl}
//                             title="PDF Preview"
//                             className="w-full h-full"
//                             frameBorder="0"
//                             onError={handlePdfError}
//                           />
//                           <div className="p-4 bg-gray-100 border-t border-gray-200">
//                             <p className="text-sm text-gray-600 text-center">
//                               If the PDF doesn't load,{" "}
//                               <a
//                                 href={report.fileUrl}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="text-green-600 hover:text-green-700 underline"
//                               >
//                                 open it in a new tab
//                               </a>
//                             </p>
//                           </div>
//                         </>
//                       )}
//                     </div>
//                   ) : (
//                     <div className="flex justify-center p-4">
//                       <img
//                         src={report.fileUrl}
//                         alt="Medical report"
//                         className="max-w-full max-h-96 object-contain rounded-lg"
//                         onError={handleImageError}
//                       />
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {activeTab === "analysis" && aiAnalysis && (
//               <div>
//                 <div className="flex justify-between items-center mb-6">
//                   <h3 className="text-lg font-semibold text-gray-800">AI Analysis</h3>
//                   <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
//                     <button
//                       onClick={() => setLanguage("english")}
//                       className={`px-3 py-1 rounded-md transition-colors ${
//                         language === "english"
//                           ? "bg-white text-gray-800 shadow-sm"
//                           : "text-gray-600 hover:text-gray-800"
//                       }`}
//                     >
//                       English
//                     </button>
//                     <button
//                       onClick={() => setLanguage("urdu")}
//                       className={`px-3 py-1 rounded-md transition-colors ${
//                         language === "urdu"
//                           ? "bg-white text-gray-800 shadow-sm"
//                           : "text-gray-600 hover:text-gray-800"
//                       }`}
//                     >
//                       Roman Urdu
//                     </button>
//                   </div>
//                 </div>

//                 <div className="space-y-6">
//                   {/* Summary */}
//                   <div className="bg-green-50 rounded-xl p-6">
//                     <h4 className="font-semibold text-green-800 mb-3 flex items-center">
//                       <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                       </svg>
//                       Summary
//                     </h4>
//                     <p className="text-gray-700 leading-relaxed">
//                       {language === "english" 
//                         ? aiAnalysis.summary 
//                         : getUrduText(aiAnalysis, "summary")
//                       }
//                     </p>
//                   </div>

//                   {/* Key Findings */}
//                   {aiAnalysis.keyFindings && (
//                     <div className="bg-yellow-50 rounded-xl p-6">
//                       <h4 className="font-semibold text-yellow-800 mb-3 flex items-center">
//                         <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
//                         </svg>
//                         Key Findings
//                       </h4>
//                       <ul className="space-y-2">
//                         {aiAnalysis.keyFindings.map((finding, index) => (
//                           <li key={index} className="text-gray-700 leading-relaxed">
//                             • {language === "english" ? finding : (aiAnalysis.urdu?.keyFindings?.[index] || finding)}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}

//                   {/* Doctor Questions */}
//                   {aiAnalysis.doctorQuestions && (
//                     <div className="bg-blue-50 rounded-xl p-6">
//                       <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
//                         <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                         </svg>
//                         Questions for Your Doctor
//                       </h4>
//                       <ul className="space-y-2">
//                         {aiAnalysis.doctorQuestions.map((question, index) => (
//                           <li key={index} className="text-gray-700 leading-relaxed">
//                             • {language === "english" ? question : (aiAnalysis.urdu?.doctorQuestions?.[index] || question)}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}

//                   {/* Health Tips */}
//                   {aiAnalysis.healthTips && (
//                     <div className="bg-purple-50 rounded-xl p-6">
//                       <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
//                         <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
//                         </svg>
//                         Health Tips
//                       </h4>
//                       <ul className="space-y-2">
//                         {aiAnalysis.healthTips.map((tip, index) => (
//                           <li key={index} className="text-gray-700 leading-relaxed">
//                             • {language === "english" ? tip : (aiAnalysis.urdu?.healthTips?.[index] || tip)}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}

//                   {/* Disclaimer */}
//                   <div className="bg-red-50 rounded-xl p-4 border border-red-200">
//                     <p className="text-sm text-red-700 text-center">
//                       <strong>Disclaimer:</strong> This AI analysis is for educational purposes only. 
//                       Always consult with a qualified healthcare professional for medical advice and diagnosis.
//                     </p>
//                     <p className="text-sm text-red-600 text-center mt-2">
//                       <strong>Roman Urdu:</strong> "Yeh AI analysis sirf samajhne ke liye hai. Hamesha doctor se mashwara karein."
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {activeTab === "analysis" && !aiAnalysis && (
//               <div className="text-center py-12">
//                 <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
//                   </svg>
//                 </div>
//                 <h3 className="text-xl font-semibold text-gray-700 mb-2">No AI Analysis Yet</h3>
//                 <p className="text-gray-500 mb-4">
//                   Get AI-powered insights about your medical report.
//                 </p>
//                 <p className="text-sm text-gray-400 mb-6">
//                   Analysis includes summary, key findings, doctor questions, and health tips in English and Roman Urdu.
//                 </p>
//                 <button
//                   onClick={handleAnalyzeWithAI}
//                   className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors font-semibold"
//                 >
//                   Analyze with AI
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReportDetails;




import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";

const ReportDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState("preview");
  const [language, setLanguage] = useState("english");
  const [pdfError, setPdfError] = useState(false);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/upload/${id}`);
        setReport(res.data);
        
        if (res.data.aiAnalysis) {
          setAiAnalysis(res.data.aiAnalysis);
        }
      } catch (err) {
        alert("Failed to fetch report");
        navigate("/my-reports");
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id, navigate]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this report? This action cannot be undone.")) return;
    
    try {
      await API.delete(`/upload/${id}`);
      alert("Report deleted successfully!");
      navigate("/my-reports");
    } catch (err) {
      alert("Failed to delete report");
    }
  };

  const getUrduText = (analysis, section) => {
    if (!analysis?.urdu) return "Urdu translation not available";
    
    if (typeof analysis.urdu[section] === 'string') {
      return analysis.urdu[section];
    } else if (Array.isArray(analysis.urdu[section])) {
      return analysis.urdu[section][0] || "Translation available";
    }
    return analysis.urdu.summary || "Translation loading...";
  };

  const handlePdfError = () => {
    setPdfError(true);
  };

  const handleImageError = (e) => {
    e.target.src = `data:image/svg+xml;base64,${btoa(`
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" 
              font-family="Arial" font-size="16" fill="#9ca3af">
          Image Not Available
        </text>
      </svg>
    `)}`;
  };

  const isPDF = (fileUrl) => {
    if (!fileUrl) return false;
    return fileUrl.toLowerCase().includes('.pdf') || 
           fileUrl.toLowerCase().includes('application/pdf');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading report details...</p>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Report Not Found</h3>
          <p className="text-gray-600 mb-6">The requested report could not be found.</p>
          <button
            onClick={() => navigate("/my-reports")}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Back to My Reports
          </button>
        </div>
      </div>
    );
  }

  const fileIsPDF = isPDF(report.fileUrl);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Report Analysis
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="max-w-xs truncate">{report.fileName}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{new Date(report.uploadedAt).toLocaleDateString()}</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  fileIsPDF ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"
                }`}>
                  {fileIsPDF ? "PDF" : "IMAGE"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleDelete}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-6">
          <div className="border-b">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab("preview")}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === "preview"
                    ? "text-green-600 border-b-2 border-green-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Document Preview
              </button>
              <button
                onClick={() => setActiveTab("analysis")}
                disabled={!aiAnalysis}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  !aiAnalysis ? "opacity-50 cursor-not-allowed" : ""
                } ${
                  activeTab === "analysis"
                    ? "text-green-600 border-b-2 border-green-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                AI Analysis {aiAnalysis && "✨"}
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "preview" && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Document Preview</h3>
                  <a
                    href={report.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span>Open Full View</span>
                  </a>
                </div>

                <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                  {fileIsPDF ? (
                    <div className="w-full h-96 md:h-[600px] flex flex-col items-center justify-center">
                      {pdfError ? (
                        <div className="text-center p-8">
                          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2">PDF Preview Not Available</h4>
                          <p className="text-gray-600 mb-4">The PDF could not be loaded in the preview.</p>
                          <a
                            href={report.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            <span>Download PDF</span>
                          </a>
                        </div>
                      ) : (
                        <>
                          <iframe
                            src={report.fileUrl}
                            title="PDF Preview"
                            className="w-full h-full"
                            frameBorder="0"
                            onError={handlePdfError}
                          />
                          <div className="p-4 bg-gray-100 border-t border-gray-200">
                            <p className="text-sm text-gray-600 text-center">
                              If the PDF doesn't load,{" "}
                              <a
                                href={report.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-green-600 hover:text-green-700 underline"
                              >
                                open it in a new tab
                              </a>
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="flex justify-center p-4">
                      <img
                        src={report.fileUrl}
                        alt="Medical report"
                        className="max-w-full max-h-96 object-contain rounded-lg"
                        onError={handleImageError}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "analysis" && aiAnalysis && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-800">AI Analysis</h3>
                  <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setLanguage("english")}
                      className={`px-3 py-1 rounded-md transition-colors ${
                        language === "english"
                          ? "bg-white text-gray-800 shadow-sm"
                          : "text-gray-600 hover:text-gray-800"
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => setLanguage("urdu")}
                      className={`px-3 py-1 rounded-md transition-colors ${
                        language === "urdu"
                          ? "bg-white text-gray-800 shadow-sm"
                          : "text-gray-600 hover:text-gray-800"
                      }`}
                    >
                      Roman Urdu
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Summary */}
                  <div className="bg-green-50 rounded-xl p-6">
                    <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Summary
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {language === "english" 
                        ? aiAnalysis.summary 
                        : getUrduText(aiAnalysis, "summary")
                      }
                    </p>
                  </div>

                  {/* Key Findings */}
                  {aiAnalysis.keyFindings && (
                    <div className="bg-yellow-50 rounded-xl p-6">
                      <h4 className="font-semibold text-yellow-800 mb-3 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                        Key Findings
                      </h4>
                      <ul className="space-y-2">
                        {aiAnalysis.keyFindings.map((finding, index) => (
                          <li key={index} className="text-gray-700 leading-relaxed">
                            • {language === "english" ? finding : (aiAnalysis.urdu?.keyFindings?.[index] || finding)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Doctor Questions */}
                  {aiAnalysis.doctorQuestions && (
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Questions for Your Doctor
                      </h4>
                      <ul className="space-y-2">
                        {aiAnalysis.doctorQuestions.map((question, index) => (
                          <li key={index} className="text-gray-700 leading-relaxed">
                            • {language === "english" ? question : (aiAnalysis.urdu?.doctorQuestions?.[index] || question)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Health Tips */}
                  {aiAnalysis.healthTips && (
                    <div className="bg-purple-50 rounded-xl p-6">
                      <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        Health Tips
                      </h4>
                      <ul className="space-y-2">
                        {aiAnalysis.healthTips.map((tip, index) => (
                          <li key={index} className="text-gray-700 leading-relaxed">
                            • {language === "english" ? tip : (aiAnalysis.urdu?.healthTips?.[index] || tip)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Disclaimer */}
                  <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                    <p className="text-sm text-red-700 text-center">
                      <strong>Disclaimer:</strong> This AI analysis is for educational purposes only. 
                      Always consult with a qualified healthcare professional for medical advice and diagnosis.
                    </p>
                    <p className="text-sm text-red-600 text-center mt-2">
                      <strong>Roman Urdu:</strong> "Yeh AI analysis sirf samajhne ke liye hai. Hamesha doctor se mashwara karein."
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportDetails;