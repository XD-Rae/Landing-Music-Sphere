import { Routes, Route } from "react-router-dom";
import { BrowserRouter as Router } from "react-router-dom";

import Home from "./pages/Home";
import Program from "./pages/Program";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import VerifyOTP from "./pages/VerifyOTP";
import Success from "./pages/Success";
import Login from "./pages/Login";





function App() {
  return (
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Navbar />

          <main className="flex-1 pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/program" element={<Program />} />
              <Route path="/register" element={<Register />} />
              <Route path="/verify-otp" element={<VerifyOTP />} />
              <Route path="/success" element={<Success />} />
    

            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
  );
}

export default App;
