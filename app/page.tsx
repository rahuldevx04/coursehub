import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 border-b">
        <h1 className="text-2xl font-bold text-blue-600">CourseHub</h1>

        <div className="flex gap-6 items-center">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link href="/courses" className="hover:text-blue-600">
            Courses
          </Link>

          <Link href="/login" className="hover:text-blue-600">
            Login
          </Link>

          <Link
            href="/register"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Welcome Section */}
      <main className="text-center py-20 px-6">
        <h2 className="text-4xl font-bold mb-4">
          Welcome to CourseHub
        </h2>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Learn new skills, explore courses, and track your learning progress
          with our online course management system.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/courses"
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
          >
            Explore Courses
          </Link>

          <Link
            href="/register"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded hover:bg-blue-50"
          >
            Get Started
          </Link>
        </div>
      </main>

      {/* Courses Section */}
      <section className="px-8 py-12 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8">
          Available Courses
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="border rounded-lg p-5">
            <h3 className="font-bold text-lg mb-2">Web Development</h3>
            <p className="text-gray-600 text-sm">
              Learn HTML, CSS, JavaScript and React.
            </p>
            <p className="text-sm mt-3">Duration: 8 Weeks</p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-bold text-lg mb-2">Database Management</h3>
            <p className="text-gray-600 text-sm">
              Learn SQL and database concepts.
            </p>
            <p className="text-sm mt-3">Duration: 6 Weeks</p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-bold text-lg mb-2">Python Programming</h3>
            <p className="text-gray-600 text-sm">
              Learn Python programming from basics.
            </p>
            <p className="text-sm mt-3">Duration: 10 Weeks</p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-bold text-lg mb-2">Java Programming</h3>
            <p className="text-gray-600 text-sm">
              Learn Java and object-oriented programming.
            </p>
            <p className="text-sm mt-3">Duration: 8 Weeks</p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/courses"
            className="text-blue-600 hover:underline"
          >
            View All Courses →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t text-center py-6 mt-10">
        <p className="text-gray-500 text-sm">
          © 2026 CourseHub - Online Course Management System
        </p>
      </footer>
    </div>
  );
}