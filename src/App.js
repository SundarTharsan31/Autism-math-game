import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductHome from "./components/ProductHome";
import About from "./components/About";
import OperationSelect from "./components/OperationSelect";
import LevelSelect from "./components/LevelSelect";
import Quiz from "./components/Quiz";
import LearningBasics from "./components/LearningBasics";
import MemoryGame from "./components/MemoryGame";
import Dashboard from "./components/Dashboard";

/* ✅ NEW IMPORT */
import TimeSenseHome from "./components/timesense/TimeSenseHome";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductHome />} />
        <Route path="/about" element={<About />} />
        <Route path="/operations" element={<OperationSelect />} />
        <Route path="/levels/:type" element={<LevelSelect />} />
        <Route path="/quiz/:type/:level" element={<Quiz />} />
        <Route path="/learning/:type" element={<LearningBasics />} />
        <Route path="/memory" element={<MemoryGame />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* ✅ NEW ROUTE */}
        <Route path="/timesense" element={<TimeSenseHome />} />
      </Routes>
    </Router>
  );
}

export default App;