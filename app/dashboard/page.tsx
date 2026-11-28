// export const dynamic = "force-dynamic";
export const instant = false;
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import pool from "@/lib/PostgreSQL";
import Link from "next/link";


export default async function DashboardPage() {
  const session = await getSession();

  if (!session || !session.userId) {
    redirect("/login");
  }

  // Get student details
  const userResult = await pool.query(
    "SELECT name, email FROM users WHERE id = $1",
    [session.userId]
  );

  const user = userResult.rows[0];

  if (!user) {
    redirect("/login");
  }

  // Get enrolled courses
  const enrollmentResult = await pool.query(
    `SELECT courses.*, enrollments.progress
     FROM enrollments
     JOIN courses ON enrollments.course_id = courses.id
     WHERE enrollments.user_id = $1`,
    [session.userId]
  );

  const enrolledCourses = enrollmentResult.rows;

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
          Welcome, {user.name}!
        </h2>

        <p className="text-gray-600 mb-6">
          Welcome to your student dashboard.
        </p>

        {/* Student Information */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h3 className="text-lg font-semibold mb-2">
            Student Information
          </h3>

          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>

        {/* Enrolled Courses */}
        <div className="bg-white p-6 rounded-lg shadow">

          <h3 className="text-lg font-semibold mb-4">
            My Courses
          </h3>

          {enrolledCourses.length === 0 ? (
            <div>
              <p className="text-gray-600">
                You haven't enrolled in any courses yet.
              </p>

              <Link
                href="/courses"
                className="inline-block mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="space-y-4">

              {enrolledCourses.map((course: any) => (
                <div
  key={course.id}
  className="border rounded-lg p-4"
>
  <h4 className="font-semibold">
    {course.title}
  </h4>

  <p className="text-gray-600 mt-1">
    {course.description}
  </p>

  <p className="mt-2 text-sm">
    Progress: {course.progress}%
  </p>

  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
    <div
      className="bg-blue-500 h-2 rounded-full"
      style={{
        width: `${course.progress}%`,
      }}
    />
  </div>

  {course.progress < 100 ? (
    <form action="/api/progress" method="POST">
      <input
        type="hidden"
        name="courseId"
        value={course.id}
      />

      <button
        type="submit"
        className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Update Progress (+25%)
      </button>
    </form>
  ) : (
    <p className="mt-3 text-green-600 font-medium">
      Course Completed!
    </p>
  )}
</div>
              ))}

            </div>
          )}

          <Link
            href="/courses"
            className="inline-block mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Browse More Courses
          </Link>

        </div>

      </main>
    </div>
  );
}