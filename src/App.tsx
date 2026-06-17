import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AnimalProfile from "@/pages/AnimalProfile";
import Feeding from "@/pages/Feeding";
import Health from "@/pages/Health";
import Breeding from "@/pages/Breeding";
import Enclosure from "@/pages/Enclosure";
import Behavior from "@/pages/Behavior";
import Education from "@/pages/Education";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AnimalProfile />} />
        <Route path="/feeding" element={<Feeding />} />
        <Route path="/health" element={<Health />} />
        <Route path="/breeding" element={<Breeding />} />
        <Route path="/enclosure" element={<Enclosure />} />
        <Route path="/behavior" element={<Behavior />} />
        <Route path="/education" element={<Education />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
