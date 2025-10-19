import { Routes, Route } from "react-router-dom";
import { ChatBotProvider } from './contexts/ChatBotContext';
import ChatBot from './components/ChatBot';
import Login from "./pages/Login";
import Register from "./pages/Register";
import UploadReport from "./pages/UploadReport";
import MyReports from "./pages/MyReports";
import Dashboard from "./pages/Dashboard";
import AddVitals from "./pages/AddVitals";
import VitalsTimeline from "./pages/VitalsTimeline";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ReportDetails from "./pages/ReportDetails";

function App() {
  return (
    <ChatBotProvider>
        <div className="App">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/upload" element={<UploadReport />} />
              <Route path="/my-reports" element={<MyReports />} />
              <Route path="/report/:id" element={<ReportDetails />} />
              <Route path="/add-vitals" element={<AddVitals />} />
              <Route path="/vitals-timeline" element={<VitalsTimeline />} />
            </Routes>
          </main>
          <Footer />
          <ChatBot />
        </div>
    </ChatBotProvider>
  );
}

export default App;
