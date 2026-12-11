import { prismaClient } from '../src/prisma/db.ts';


const publicFields = ['id', 'name', 'email', 'createdAt'];

const UserModel = {
    findAll() {
    return prismaClient.orm.public.User.select(...publicFields).all();
  },
    createUser({ name, email, password }) {
    return prismaClient.orm.public.User
      .select(...publicFields)
      .create({ name, email, password });
  },

  update(id, data) {
    return prismaClient.orm.public.User
      .where({ id })
      .select(...publicFields)
      .update(data);
  },

  delete(id) {
    return prismaClient.orm.public.User.where({ id }).delete();
  },
}

export default UserModel;
