import pool from "@/lib/PostgreSQL";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function POST(request: Request) {
  const session = await getSession();

  if (!session || !session.userId) {
    redirect("/login");
  }

  const formData = await request.formData();
  const courseId = formData.get("courseId");

  if (!courseId) {
    redirect("/courses");
  }

  // Check if already enrolled
  const existing = await pool.query(
    `SELECT id FROM enrollments
     WHERE user_id = $1 AND course_id = $2`,
    [session.userId, courseId]
  );

  if (existing.rows.length > 0) {
    redirect("/dashboard");
  }

  // Enroll student
  await pool.query(
    `INSERT INTO enrollments (user_id, course_id, progress)
     VALUES ($1, $2, 0)`,
    [session.userId, courseId]
  );

  redirect("/dashboard");
}