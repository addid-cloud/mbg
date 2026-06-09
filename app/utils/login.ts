import { User } from "./Interfaces";
function login(username: string, password: string, users: User[]): User | null {
  const user = users.find((u) => u.email === username);

  if (!user) return null;

  const hashed = hashPassword(password);

  return hashed === user.passwordHash ? user : null;
}

function hashPassword(password: string): string {
  return btoa(password);
}
