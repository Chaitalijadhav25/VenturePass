import { MOCK_ADMIN_AUTH } from '../config/adminAuth';

const MOCK_USERS_KEY = 'venturepass_mock_users';

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(MOCK_USERS_KEY)) || [];
  } catch {
    return [];
  }
}

export const mockAuthService = {
  getUsers() {
    return readUsers();
  },
  registerStudent({ email, password }) {
    const users = readUsers();
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }
    const user = { email: normalizedEmail, password, role: 'user' };
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify([...users, user]));
    return user;
  },
  authenticateStudent(email, password) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = readUsers().find(
      (item) => item.email.toLowerCase() === normalizedEmail && item.password === password,
    );
    if (!user) throw new Error('Email or password is incorrect.');
    return { role: 'user', email: user.email };
  },
  authenticateAdmin(email, password) {
    if (
      email.trim().toLowerCase() !== MOCK_ADMIN_AUTH.email ||
      password !== MOCK_ADMIN_AUTH.password
    ) {
      throw new Error('Invalid admin email or password.');
    }
    return { role: 'admin', email: MOCK_ADMIN_AUTH.email, name: MOCK_ADMIN_AUTH.name };
  },
};
