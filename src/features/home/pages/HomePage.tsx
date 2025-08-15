import type { FC } from "react";
//import { Link } from "react-router-dom";

/**
 * Simple home page component
 * Basic landing page for the application
 */
const HomePage: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-6">
          AI Timetabling
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mb-8">
          A modern frontend for UniTime - the comprehensive educational scheduling system.
        </p>

        {/* <div className="flex gap-4 justify-center">
          <Link
            to="/course-timetabling"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow hover:from-blue-600 hover:to-purple-600 transition">
            Course Timetabling
          </Link>
        </div> */}
      </div>
    </div>
  );
};

export default HomePage;
