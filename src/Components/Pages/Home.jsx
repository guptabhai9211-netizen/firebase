import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">

      <div className="bg-white p-10 rounded-xl shadow-lg text-center">

        <h1 className="text-3xl font-bold mb-4">
          Welcome
        </h1>

        <Link
          to="/login"
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Login
        </Link>

      </div>

    </div>
  );
}