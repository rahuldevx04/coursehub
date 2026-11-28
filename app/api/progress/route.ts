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
    redirect("/dashboard");
  }

  // Get current progress
  const result = await pool.query(
    `SELECT progress FROM enrollments
     WHERE user_id = $1 AND course_id = $2`,
    [session.userId, courseId]
  );

  if (result.rows.length === 0) {
    redirect("/dashboard");
  }

  const currentProgress = result.rows[0].progress;

  // Increase progress by 25%
  const newProgress = Math.min(currentProgress + 25, 100);

  // Update progress
  await pool.query(
    `UPDATE enrollments
     SET progress = $1
     WHERE user_id = $2 AND course_id = $3`,
    [newProgress, session.userId, courseId]
  );

  redirect("/dashboard");
}