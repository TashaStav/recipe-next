let users = [
  {
    id: 1,
    name: "Иван",
    email: "ivan@example.com",
  },
  {
    id: 2,
    name: "Анна",
    email: "anna@example.com",
  },
];

let nextId = 3;

export const usersService = {
  findAll() {
    return users;
  },

  findById(id) {
    return users.find((user) => user.id === id);
  },

  create(data) {
    const user = {
      id: nextId++,
      name: data.name,
      email: data.email,
    };

    users.push(user);
    return user;
  },

  update(id, data) {
    const user = this.findById(id);

    if (!user) {
      return null;
    }

    if (data.name !== undefined) {
      user.name = data.name;
    }

    if (data.email !== undefined) {
      user.email = data.email;
    }

    return user;
  },

  delete(id) {
    const index = users.findIndex((user) => user.id === id);

    if (index === -1) {
      return false;
    }

    users.splice(index, 1);
    return true;
  },
};