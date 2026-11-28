export const instant = false;
import pool from "@/lib/PostgreSQL";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";


export default async function CoursesPage() {
  const session = await getSession();

  if (!session || !session.userId) {
    redirect("/login");
  }

  const result = await pool.query("SELECT * FROM courses");

  const courses = result.rows;

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      <nav className="bg-white border-b p-4">
  <div className="max-w-5xl mx-auto flex justify-between items-center">
    <h1 className="text-xl font-bold">CourseHub</h1>

    <div className="flex gap-4">
      <Link href="/dashboard" className="text-blue-600">
        Dashboard
      </Link>

      <Link href="/courses" className="text-blue-600">
        Courses
      </Link>

      <form action="/api/logout" method="POST">
        <button className="text-red-600">
          Logout
        </button>
      </form>
    </div>
  </div>
</nav>

      <main className="max-w-5xl mx-auto p-6">

        <h2 className="text-2xl font-bold mb-2">
          Available Courses
        </h2>

        <p className="text-gray-600 mb-6">
          Browse and enroll in courses.
        </p>

        <div className="grid gap-4 md:grid-cols-2">

          {courses.map((course: any) => (
            <div
              key={course.id}
              className="bg-white p-5 rounded-lg shadow"
            >
              <h3 className="text-lg font-semibold mb-2">
                {course.title}
              </h3>

              <p className="text-gray-600 mb-3">
                {course.description}
              </p>

              <p className="text-sm mb-1">
                <strong>Instructor:</strong> {course.instructor}
              </p>

              <p className="text-sm mb-4">
                <strong>Duration:</strong> {course.duration}
              </p>

              <form action="/api/enrollments" method="POST">
                <input
                  type="hidden"
                  name="courseId"
                  value={course.id}
                />

                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Enroll
                </button>
              </form>
            </div>
          ))}

        </div>

      </main>
    </div>
  );
}