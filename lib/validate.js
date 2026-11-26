// Shared by the contact form (browser) and the API route (server)
export function validateContact(values) {
  const name = String(values?.name ?? "").trim();
  const email = String(values?.email ?? "").trim();
  const message = String(values?.message ?? "").trim();
  const errors = {};

  if (name.length < 2) errors.name = "Enter your name (at least 2 letters).";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email, like name@example.com.";
  if (message.length < 10) errors.message = "Tell us a little more (at least 10 characters).";

  return errors;
}
