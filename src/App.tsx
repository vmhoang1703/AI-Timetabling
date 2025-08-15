import { Routes, Route } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import HomePage from "@/features/home/pages/HomePage";
import InstructionalOfferings from "@/features/courses/pages/InstructionalOfferings";
import Classes from "./features/courses/pages/Classes";
import Curricula from "./features/courses/pages/Curricula";
import ProjectionRules from "./features/courses/pages/ProjectionRules";
import Instructors from "./features/courses/pages/Instructors";
import InstructorAttributes from "./features/courses/pages/InstructorAttributes";
import Rooms from "./features/courses/pages/Rooms";
import RoomFeatures from "./features/courses/pages/RoomFeatures";
import RoomGroups from "./features/courses/pages/RoomGroups";
import TravelTimes from "./features/courses/pages/TravelTimes";
import DistributionPreferences from "./features/courses/pages/DistributionPreferences";
import Reservations from "./features/courses/pages/Reservations";
import ClassAssignments from "./features/courses/pages/ClassAssignments";
import RoomDetail from "./features/courses/pages/RoomDetail";

/**
 * Main App component with routes
 * Uses Layout for consistent UI across pages
 */
function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/instructional-offerings" element={<InstructionalOfferings />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/curricula" element={<Curricula />} />
        <Route path="/projection-rules" element={<ProjectionRules />} />
        <Route path="/instructors" element={<Instructors />} />
        <Route path="/instructor-attributes" element={<InstructorAttributes />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/room-features" element={<RoomFeatures />} />
        <Route path="/room-groups" element={<RoomGroups />} />
        <Route path="/travel-times" element={<TravelTimes />} />
        <Route path="/distribution-preferences" element={<DistributionPreferences />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/class-assignments" element={<ClassAssignments />} />
        <Route path="/room/:roomId" element={<RoomDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
