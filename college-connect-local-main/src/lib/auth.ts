export interface User {
  name: string;
  email: string;
  role: "user" | "admin";
}

// Initialize with default admin user
export const initializeAuth = () => {
  const users = localStorage.getItem("users");
  if (!users) {
    const defaultUsers = [
      {
        name: "Admin User",
        email: "admin@college.com",
        password: "admin123",
        role: "admin",
      },
      {
        name: "Test User",
        email: "user@college.com",
        password: "user123",
        role: "user",
      },
    ];
    localStorage.setItem("users", JSON.stringify(defaultUsers));
  }
};

// Login function
export const login = (email: string, password: string): User | null => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(
    (u: any) => u.email === email && u.password === password
  );

  if (user) {
    const loggedInUser: User = {
      name: user.name,
      email: user.email,
      role: user.role,
    };
    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
    return loggedInUser;
  }

  return null;
};

// Register function
export const register = (
  name: string,
  email: string,
  password: string
): User | null => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  // Check if user already exists
  if (users.find((u: any) => u.email === email)) {
    return null;
  }

  const newUser = { name, email, password, role: "user" };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  const loggedInUser: User = { name, email, role: "user" };
  localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
  return loggedInUser;
};

// Get current user
export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem("loggedInUser");
  return user ? JSON.parse(user) : null;
};

// Logout function
export const logout = () => {
  localStorage.removeItem("loggedInUser");
};

// Check if user is admin
export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.role === "admin";
};
