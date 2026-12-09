import jwt from "jsonwebtoken";

/** Authorization header for a valid admin token signed with the test secret. */
export function adminAuth() {
  const token = jwt.sign({ name: "Test Admin" }, process.env.JWT_SECRET!, {
    expiresIn: "5m",
  });
  return `Bearer ${token}`;
}
