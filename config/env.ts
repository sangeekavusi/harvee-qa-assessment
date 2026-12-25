import "dotenv/config";

// Stop with a clear message if a setting is missing, instead of failing later in a confusing way.
function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. Copy .env.example to .env first.`);
  return value;
}

export const env = {
  baseUrl: required("BASE_URL"),
  standardUser: required("STANDARD_USER"),
  lockedOutUser: required("LOCKED_OUT_USER"),
  password: required("PASSWORD"),
};
