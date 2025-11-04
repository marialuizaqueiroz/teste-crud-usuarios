
import { v4 as uuidv4 } from 'uuid';

interface User {
  id: string;
  nome: string;
  email: string;
}

const users: User[] = [];

export function createUser(data: { nome: string; email: string }): User {
  const user: User = { id: uuidv4(), ...data };
  users.push(user);
  return user;
}

export function getAllUsers(): User[] {
  return users;
}
