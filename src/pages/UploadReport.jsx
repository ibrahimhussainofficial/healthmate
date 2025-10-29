// import { useState, useRef } from "react";
// import API from "../api/axiosConfig";

// const UploadReport = () => {
//   const [file, setFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const fileInputRef = useRef(null);

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     if (selectedFile) {
//       setFile(selectedFile);
//       // Create preview URL for images
//       if (selectedFile.type.startsWith("image/")) {
//         setPreviewUrl(URL.createObjectURL(selectedFile));
//       }
//     }
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);
    
//     const droppedFile = e.dataTransfer.files[0];
//     if (droppedFile) {
//       setFile(droppedFile);
//       if (droppedFile.type.startsWith("image/")) {
//         setPreviewUrl(URL.createObjectURL(droppedFile));
//       }
//     }
//   };

//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!file) {
//       alert("Please select a file");
//       return;
//     }

//     const token = localStorage.getItem("token");
//     if (!token) {
//       alert("You must be logged in");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       setLoading(true);
//       const res = await API.post("/upload", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       setPreviewUrl(res.data.url);
//       alert("File uploaded successfully!");
//       // Reset form after successful upload
//       setFile(null);
//       if (fileInputRef.current) {
//         fileInputRef.current.value = "";
//       }
//     } catch (error) {
//       console.error(error);
//       alert(error.response?.data?.message || "Upload failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBrowseClick = () => {
//     fileInputRef.current?.click();
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
//       <div className="max-w-md mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800 mb-2">
//             Upload Medical Report
//           </h1>
//           <p className="text-gray-600">
//             Upload your lab reports, prescriptions, or medical documents
//           </p>
//         </div>

//         {/* Upload Card */}
//         <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
//           <form onSubmit={handleUpload}>
//             {/* Drag & Drop Area */}
//             <div
//               className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
//                 dragActive
//                   ? "border-green-500 bg-green-50"
//                   : "border-gray-300 hover:border-green-400 hover:bg-green-25"
//               } ${file ? "border-green-500 bg-green-50" : ""}`}
//               onDragEnter={handleDrag}
//               onDragLeave={handleDrag}
//               onDragOver={handleDrag}
//               onDrop={handleDrop}
//               onClick={handleBrowseClick}
//             >
//               <div className="flex flex-col items-center justify-center space-y-4">
//                 <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
//                   <svg
//                     className="w-8 h-8 text-green-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
//                     />
//                   </svg>
//                 </div>
                
//                 <div>
//                   <p className="text-lg font-semibold text-gray-700 mb-1">
//                     {file ? file.name : "Drop your file here"}
//                   </p>
//                   <p className="text-sm text-gray-500">
//                     {file
//                       ? "Click to change file"
//                       : "or click to browse files"}
//                   </p>
//                 </div>

//                 <p className="text-xs text-gray-400">
//                   Supports: JPG, PNG, PDF (Max: 10MB)
//                 </p>
//               </div>

//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 onChange={handleFileChange}
//                 className="hidden"
//                 accept=".jpg,.jpeg,.png,.pdf"
//               />
//             </div>

//             {/* File Info */}
//             {file && (
//               <div className="mt-4 p-4 bg-blue-50 rounded-lg">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-3">
//                     <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
//                       <svg
//                         className="w-5 h-5 text-blue-600"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                         />
//                       </svg>
//                     </div>
//                     <div>
//                       <p className="font-medium text-gray-800 text-sm">
//                         {file.name}
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         {(file.size / (1024 * 1024)).toFixed(2)} MB
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setFile(null);
//                       setPreviewUrl("");
//                       if (fileInputRef.current) {
//                         fileInputRef.current.value = "";
//                       }
//                     }}
//                     className="text-red-500 hover:text-red-700 p-1"
//                   >
//                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>
//             )}

//             {/* Upload Button */}
//             <button
//               type="submit"
//               disabled={loading || !file}
//               className={`w-full mt-6 py-3 px-4 rounded-xl font-semibold text-white transition-all duration-200 ${
//                 loading || !file
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//               }`}
//             >
//               {loading ? (
//                 <div className="flex items-center justify-center space-x-2">
//                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                   <span>Uploading...</span>
//                 </div>
//               ) : (
//                 "Upload Report"
//               )}
//             </button>
//           </form>
//         </div>

//         {/* Preview Section */}
//         {previewUrl && (
//           <div className="bg-white rounded-2xl shadow-lg p-6">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4">
//               Uploaded File Preview
//             </h3>
//             <div className="flex justify-center">
//               {previewUrl.endsWith(".pdf") ? (
//                 <div className="text-center">
//                   <div className="w-20 h-20 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-3">
//                     <svg
//                       className="w-10 h-10 text-red-600"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                       />
//                     </svg>
//                   </div>
//                   <p className="text-sm text-gray-600 mb-3">PDF Document</p>
//                   <a
//                     href={previewUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
//                   >
//                     <span>View PDF</span>
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
//                     </svg>
//                   </a>
//                 </div>
//               ) : (
//                 <div className="text-center">
//                   <img
//                     src={previewUrl}
//                     alt="Uploaded preview"
//                     className="max-w-full h-auto max-h-64 rounded-lg shadow-md mx-auto"
//                   />
//                   <p className="text-sm text-gray-600 mt-3">Image Preview</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UploadReport;


// ------------------------------------------------------------------------------------------------


// src/pages/UploadReport.jsx
import { useState, useRef } from "react";
import API from "../api/axiosConfig";
import { Document, Page, pdfjs } from "react-pdf";

// Set pdf.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

const UploadReport = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setAiAnalysis(null);
      if (selectedFile.type.startsWith("image/")) {
        setPreviewUrl(URL.createObjectURL(selectedFile));
      } else {
        setPreviewUrl(""); // Reset for PDFs until upload
      }
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setAiAnalysis(null);
      if (droppedFile.type.startsWith("image/")) {
        setPreviewUrl(URL.createObjectURL(droppedFile));
      } else {
        setPreviewUrl("");
      }
    }
  };

  // const handleUpload = async (e) => {
  //   e.preventDefault();
  //   if (!file) {
  //     alert("Please select a file");
  //     return;
  //   }

    // const token = localStorage.getItem("token");
    // if (!token) {
    //   alert("You must be logged in");
    //   return;
    // }

  //   const formData = new FormData();
  //   formData.append("file", file);

  //   try {
  //     setLoading(true);
  //     const res = await API.post("/upload", formData, {
  //       headers: {
  //         "Content-Type": "multipart/form-data",
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     setPreviewUrl(res.data.url);
  //     setAiAnalysis(res.data.file.aiAnalysis);
  //     alert("File uploaded and analyzed successfully!");
  //     setFile(null);
  //     if (fileInputRef.current) {
  //       fileInputRef.current.value = "";
  //     }
  //   } catch (error) {
  //     console.error("Upload error:", error);
  //     alert(error.response?.data?.message || "Upload failed. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleUpload = async (e) => {
  e.preventDefault();
  if (!file) {
    alert("Please select a file");
    return;
  }

  const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in");
      return;
    }

  try {
    setLoading(true);

    // 1️⃣ Send file to Gemini backend endpoint for analysis
    const formData = new FormData();
    formData.append("file", file);

    const analysisRes = await API.post("/analyze-report", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    let aiData = analysisRes.data.aiAnalysis;
    console.log("ai", aiData);
    

// 🧩 If Gemini returns a Markdown-wrapped JSON string, clean and parse it
if (typeof aiData === "string") {
  try {
    // Remove code fences like ```json and ```
    const cleanJson = aiData
      .replace(/```json/i, "")
      .replace(/```/g, "")
      .trim();

    aiData = JSON.parse(cleanJson);
  } catch (err) {
    console.error("Failed to parse AI JSON:", err);
  }
}

setAiAnalysis(aiData);
console.log("✅ Clean AI Data:", aiData);

    

    alert("AI analysis completed!");

    // 2️⃣ (Optional) Upload to your /upload route if you still want to store it:
    // const uploadRes = await API.post("/upload", formData, {
    //   headers: {
    //     "Content-Type": "multipart/form-data",
    //     Authorization: `Bearer ${token}`,
    //   },
    // });

    // setPreviewUrl(uploadRes.data.url);

    // Step 2️⃣ — Upload & Save (Cloudinary + DB)
    const uploadFormData = new FormData();
    uploadFormData.append("file", file);
    uploadFormData.append("aiAnalysis", JSON.stringify(aiData)); // send AI data to backend

    const uploadRes = await API.post("/upload", uploadFormData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });

    setPreviewUrl(uploadRes.data.url);
    alert("File uploaded and saved successfully!");

    // Step 3️⃣ — Reset UI
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }


  } catch (error) {
    console.error("Gemini analysis failed:", error);
    alert("AI analysis failed. Please try again.");
  } finally {
    setLoading(false);
  }
};


  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Upload Medical Report
          </h1>
          <p className="text-gray-600">
            Upload your lab reports, prescriptions, or medical documents
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <form onSubmit={handleUpload}>
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
                dragActive
                  ? "border-green-500 bg-green-50"
                  : "border-gray-300 hover:border-green-400 hover:bg-green-25"
              } ${file ? "border-green-500 bg-green-50" : ""}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={handleBrowseClick}
            >
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-700 mb-1">
                    {file ? file.name : "Drop your file here"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {file ? "Click to change file" : "or click to browse files"}
                  </p>
                </div>
                <p className="text-xs text-gray-400">
                  Supports: JPG, PNG, PDF (Max: 10MB)
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                className="hidden"
                accept=".jpg,.jpeg,.png,.pdf"
              />
            </div>

            {file && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-blue-600"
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
                    <div>
                      <p className="font-medium text-gray-800 text-sm">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setPreviewUrl("");
                      setAiAnalysis(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                    className="text-red-500 hover:text-red-700 p-1"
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
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !file}
              className={`w-full mt-6 py-3 px-4 rounded-xl font-semibold text-white transition-all duration-200 ${
                loading || !file
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </div>
              ) : (
                "Upload & Analyze Report"
              )}
            </button>
          </form>
        </div>

        {(previewUrl || aiAnalysis) && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            {previewUrl && (
              <>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Uploaded File Preview
                </h3>
                <div className="flex justify-center">
                  {previewUrl.endsWith(".pdf") ? (
  <div className="text-center w-full">
    <div className="w-20 h-20 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-3">
      <svg
        className="w-10 h-10 text-red-600"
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
    <p className="text-sm text-gray-600 mb-3">PDF Document Preview</p>

    {/* ✅ Use iframe for reliable PDF preview */}
    <iframe
      src={`${previewUrl}#toolbar=0`}
      title="PDF Preview"
      className="w-full h-[500px] rounded-lg border shadow-sm"
    />

    <a
      href={previewUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors mt-3"
    >
      <span>Download PDF</span>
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
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
    </a>
  </div>
) : ("")}

                </div>
              </>
            )}

            {aiAnalysis && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  AI Analysis
                </h3>
                <div className="space-y-6">
                  <div className="bg-green-50 rounded-xl p-6">
                    <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                      <svg
                        className="w-5 h-5 mr-2"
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
                      Summary
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {aiAnalysis.summary}
                    </p>
                  </div>
                  {aiAnalysis.keyFindings && (
                    <div className="bg-yellow-50 rounded-xl p-6">
                      <h4 className="font-semibold text-yellow-800 mb-3 flex items-center">
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
                          />
                        </svg>
                        Key Findings
                      </h4>
                      <ul className="space-y-2">
                        {aiAnalysis.keyFindings.map((finding, index) => (
                          <li key={index} className="text-gray-700 leading-relaxed">
                            • {finding}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {aiAnalysis.doctorQuestions && (
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        Questions for Your Doctor
                      </h4>
                      <ul className="space-y-2">
                        {aiAnalysis.doctorQuestions.map((question, index) => (
                          <li key={index} className="text-gray-700 leading-relaxed">
                            • {question}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {aiAnalysis.healthTips && (
                    <div className="bg-purple-50 rounded-xl p-6">
                      <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                          />
                        </svg>
                        Health Tips
                      </h4>
                      <ul className="space-y-2">
                        {aiAnalysis.healthTips.map((tip, index) => (
                          <li key={index} className="text-gray-700 leading-relaxed">
                            • {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {aiAnalysis.urdu && (
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5h12M9 3v2m1.5 0a3 3 0 11-6 0 3 3 0 016 0zM21 12h-6m-3 6v-2m0 0a3 3 0 106 0 3 3 0 10-6 0z"
                          />
                        </svg>
                        Roman Urdu Translation
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <p className="font-medium text-gray-700">Summary</p>
                          <p className="text-gray-600">{aiAnalysis.urdu.summary}</p>
                        </div>
                        <div>
                          <p className="font-medium text-gray-700">Key Findings</p>
                          <ul className="space-y-2">
                            {aiAnalysis.urdu.keyFindings.map((finding, index) => (
                              <li key={index} className="text-gray-600">
                                • {finding}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-medium text-gray-700">Questions for Your Doctor</p>
                          <ul className="space-y-2">
                            {aiAnalysis.urdu.doctorQuestions.map((question, index) => (
                              <li key={index} className="text-gray-600">
                                • {question}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-medium text-gray-700">Health Tips</p>
                          <ul className="space-y-2">
                            {aiAnalysis.urdu.healthTips.map((tip, index) => (
                              <li key={index} className="text-gray-600">
                                • {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadReport;

// ----------------------------------------------------------------------------------------------------