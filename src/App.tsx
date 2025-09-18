import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Admindashboard from "./pages/Admindashboard";
import Categories from "./pages/Categories";
import Navbar from "./components/Navbar";
import VerbsPage from "./pages/VerbsPage";
import ManualPayment from "./pages/ManualPayment";
import PaymentMethod from "./pages/PaymentMethod"; // ✅ NEW PAGE IMPORT

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route → Dashboard */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Dashboard />
            </>
          }
        />

        {/* Dashboard (direct URL) */}
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <Dashboard />
            </>
          }
        />

        {/* Auth pages */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Categories page */}
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/verbs" element={<VerbsPage />} />

        {/* Admin Dashboard */}
        <Route path="/admindashboard" element={<Admindashboard />} />

        {/* Payment Pages */}
        <Route path="/manual-payment" element={<ManualPayment />} />
        <Route path="/payment-method" element={<PaymentMethod />} /> {/* ✅ NEW PAGE */}

        {/* Catch-all for 404 → redirect to Dashboard */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
