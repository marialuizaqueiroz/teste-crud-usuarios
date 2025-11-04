
import { createUser, getAllUsers } from '../../src/services/userService';

describe('User Service', () => {
  test('deve criar um novo usuário', () => {
    const newUser = createUser({ nome: 'Maria', email: 'maria@email.com' });
    expect(newUser).toHaveProperty('id');
    expect(newUser.nome).toBe('Maria');
  });

  test('deve listar todos os usuários', () => {
    createUser({ nome: 'João', email: 'joao@email.com' });
    const users = getAllUsers();
    expect(users.length).toBeGreaterThan(0);
  });
});
