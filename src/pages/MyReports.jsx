// import { useEffect, useState } from "react";
// import API from "../api/axiosConfig";
// import { Link } from "react-router-dom";

// const MyReports = () => {
//   const [reports, setReports] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState("all"); // all, recent, pdf, image

//   useEffect(() => {
//     const fetchReports = async () => {
//       try {
//         setLoading(true);
//         const res = await API.get("/upload/my-files");
//         setReports(res.data);
//       } catch (error) {
//         console.error(error);
//         alert("Failed to fetch reports");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchReports();
//   }, []);

//   const filteredReports = reports.filter((report) => {
//     if (filter === "all") return true;
//     if (filter === "recent") {
//       const oneWeekAgo = new Date();
//       oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
//       return new Date(report.uploadedAt) > oneWeekAgo;
//     }
//     if (filter === "pdf") return report.fileType.includes("pdf");
//     if (filter === "image") return report.fileType.startsWith("image");
//     return true;
//   });

//   const getFileIcon = (fileType) => {
//     if (fileType.includes("pdf")) {
//       return (
//         <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
//           <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//           </svg>
//         </div>
//       );
//     } else {
//       return (
//         <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
//           <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//           </svg>
//         </div>
//       );
//     }
//   };

//   const formatFileSize = (bytes) => {
//     if (!bytes) return "N/A";
//     const mb = bytes / (1024 * 1024);
//     return mb < 1 ? `${(bytes / 1024).toFixed(1)} KB` : `${mb.toFixed(1)} MB`;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
//         <div className="max-w-6xl mx-auto">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
//             <p className="mt-4 text-gray-600">Loading your reports...</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800 mb-2">
//             My Medical Reports
//           </h1>
//           <p className="text-gray-600">
//             All your uploaded medical reports and documents in one place
//           </p>
//         </div>

//         {/* Stats and Filters */}
//         <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//             <div className="flex items-center space-x-4">
//               <div className="bg-green-100 px-4 py-2 rounded-lg">
//                 <p className="text-sm text-gray-600">Total Reports</p>
//                 <p className="text-2xl font-bold text-green-700">{reports.length}</p>
//               </div>
//               <div className="bg-blue-100 px-4 py-2 rounded-lg">
//                 <p className="text-sm text-gray-600">Showing</p>
//                 <p className="text-2xl font-bold text-blue-700">{filteredReports.length}</p>
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 onClick={() => setFilter("all")}
//                 className={`px-4 py-2 rounded-lg transition-colors ${
//                   filter === "all"
//                     ? "bg-green-600 text-white"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                 }`}
//               >
//                 All
//               </button>
//               <button
//                 onClick={() => setFilter("recent")}
//                 className={`px-4 py-2 rounded-lg transition-colors ${
//                   filter === "recent"
//                     ? "bg-green-600 text-white"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                 }`}
//               >
//                 Recent
//               </button>
//               <button
//                 onClick={() => setFilter("pdf")}
//                 className={`px-4 py-2 rounded-lg transition-colors ${
//                   filter === "pdf"
//                     ? "bg-green-600 text-white"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                 }`}
//               >
//                 PDF Files
//               </button>
//               <button
//                 onClick={() => setFilter("image")}
//                 className={`px-4 py-2 rounded-lg transition-colors ${
//                   filter === "image"
//                     ? "bg-green-600 text-white"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                 }`}
//               >
//                 Images
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Reports Grid */}
//         {filteredReports.length === 0 ? (
//           <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
//             <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//               </svg>
//             </div>
//             <h3 className="text-xl font-semibold text-gray-700 mb-2">No reports found</h3>
//             <p className="text-gray-500 mb-6">
//               {filter === "all" 
//                 ? "You haven't uploaded any medical reports yet."
//                 : `No ${filter} reports match your filter.`
//               }
//             </p>
//             <Link
//               to="/upload"
//               className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
//             >
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//               </svg>
//               <span>Upload Your First Report</span>
//             </Link>
//           </div>
//         ) : (
//           <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
//             {filteredReports.map((file) => (
//               <div
//                 key={file._id}
//                 className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
//               >
//                 {/* File Preview */}
//                 <div className="relative bg-gray-50 p-4 flex justify-center items-center h-48">
//                   {file.fileType.includes("pdf") ? (
//                     <div className="text-center">
//                       <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-3">
//                         <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                         </svg>
//                       </div>
//                       <p className="text-sm text-gray-500">PDF Document</p>
//                     </div>
//                   ) : (
//                     <img
//                       src={file.fileUrl}
//                       alt="Medical report"
//                       className="max-w-full max-h-40 object-contain rounded-lg"
//                     />
//                   )}
//                   <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
//                     <a
//                       href={file.fileUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow"
//                     >
//                       <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                       </svg>
//                     </a>
//                   </div>
//                 </div>

//                 {/* File Info */}
//                 <div className="p-6">
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="flex items-center space-x-3">
//                       {getFileIcon(file.fileType)}
//                       <div>
//                         <h3 className="font-semibold text-gray-800 line-clamp-1">
//                           {file.fileName}
//                         </h3>
//                         {/* <p className="text-sm text-gray-500">
//                           {formatFileSize(file.fileSize)}
//                         </p> */}
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
//                     <div className="flex items-center space-x-1">
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                       </svg>
//                       <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
//                     </div>
//                     <span className="px-2 py-1 bg-gray-100 rounded-md text-xs">
//                       {file.fileType.split('/')[1]?.toUpperCase() || 'FILE'}
//                     </span>
//                   </div>

//                   <div className="flex space-x-3">
//                     <Link
//                       to={`/report/${file._id}`}
//                       className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg transition-colors font-medium"
//                     >
//                       View Analysis
//                     </Link>
//                     <a
//                       href={file.fileUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex items-center justify-center w-12 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
//                     >
//                       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
//                       </svg>
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyReports;





// -----------------------------------------------------------------------------------------------------




import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { Link } from "react-router-dom";

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, recent, pdf, image

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const res = await API.get("/upload/my-files");
        setReports(res.data);
      } catch (error) {
        console.error(error);
        alert("Failed to fetch reports");
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const filteredReports = reports.filter((report) => {
    if (filter === "all") return true;
    if (filter === "recent") {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return new Date(report.createdAt) > oneWeekAgo;
    }
    if (filter === "pdf") return report.fileType.includes("pdf");
    if (filter === "image") return report.fileType.startsWith("image");
    return true;
  });

  const getFileIcon = (fileType) => {
    if (fileType.includes("pdf")) {
      return (
        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
          <svg
            className="w-6 h-6 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
      );
    } else {
      return (
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
          <svg
            className="w-6 h-6 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
      );
    }
  };

  const openCloudinaryFile = (file) => {
    if (file.fileType.includes("pdf")) {
      // Open Cloudinary's raw PDF link directly
      window.open(file.fileUrl, "_blank");
    } else {
      // For images, also open in a new tab
      window.open(file.fileUrl, "_blank");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            My Medical Reports
          </h1>
          <p className="text-gray-600">
            All your uploaded medical reports and documents in one place
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="flex space-x-4">
              <div className="bg-green-100 px-4 py-2 rounded-lg">
                <p className="text-sm text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-green-700">
                  {reports.length}
                </p>
              </div>
              <div className="bg-blue-100 px-4 py-2 rounded-lg">
                <p className="text-sm text-gray-600">Showing</p>
                <p className="text-2xl font-bold text-blue-700">
                  {filteredReports.length}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {["all", "recent", "pdf", "image"].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === type
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {type === "all"
                    ? "All"
                    : type === "recent"
                    ? "Recent"
                    : type === "pdf"
                    ? "PDF Files"
                    : "Images"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reports Grid */}
        {filteredReports.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No reports found
            </h3>
            <p className="text-gray-500 mb-6">
              {filter === "all"
                ? "You haven't uploaded any medical reports yet."
                : `No ${filter} reports match your filter.`}
            </p>
            <Link
              to="/upload"
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Upload Your First Report</span>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredReports.map((file) => (
              <div
                key={file._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* File Preview */}
                <div className="relative bg-gray-50 p-4 flex justify-center items-center h-48">
                  {file.fileType.includes("pdf") ? (
                    <div
                      className="cursor-pointer text-center"
                      onClick={() => openCloudinaryFile(file)}
                    >
                      <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                        <svg
                          className="w-8 h-8 text-red-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <p className="text-sm text-gray-500">PDF Document</p>
                    </div>
                  ) : (
                    <img
                      src={file.fileUrl}
                      alt="Medical report"
                      className="max-w-full max-h-40 object-contain rounded-lg cursor-pointer"
                      onClick={() => openCloudinaryFile(file)}
                    />
                  )}
                </div>

                {/* File Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {getFileIcon(file.fileType)}
                      <div>
                        <h3 className="font-semibold text-gray-800 line-clamp-1">
                          {file.fileName}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span>
                        {new Date(file.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <span className="px-2 py-1 bg-gray-100 rounded-md text-xs">
                      {file.fileType.split("/")[1]?.toUpperCase() || "FILE"}
                    </span>
                  </div>

                  <div className="flex space-x-3">
                    <Link
                      to={`/report/${file._id}`}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg transition-colors font-medium"
                    >
                      View Analysis
                    </Link>
                    <button
                      onClick={() => openCloudinaryFile(file)}
                      className="flex items-center justify-center w-12 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReports;
