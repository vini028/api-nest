import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateUserDto } from 'src/user/dto/update-user.dto';
import { UpdatePatchUserDto } from 'src/user/dto/update-patch-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CreateUserDto) {
    data.password = await bcrypt.hash(data.password, await bcrypt.genSalt());
    return await this.prisma.users.create({
      data,
    });
  }

  async list() {
    return await this.prisma.users.findMany();
  }

  async readOne(id: number) {
    return await this.prisma.users.findUnique({
      where: {
        id,
      },
    });
  }

  async updatePut(
    id: number,
    { email, name, password, birthAt, role }: UpdateUserDto,
  ) {
    await this.exists(id);
    if (!birthAt) {
      birthAt = undefined;
    }
    const salt = await bcrypt.genSalt();
    password = await bcrypt.hash(String(password), salt);

    return await this.prisma.users.update({
      data: {
        email,
        name,
        password,
        birthAt: birthAt ? new Date(birthAt) : null,
        role,
      },
      where: {
        id,
      },
    });
  }

  async updatePatch(
    id: number,
    { email, name, password, birthAt, role }: UpdatePatchUserDto,
  ) {
    await this.exists(id);
    const data: any = {};

    if (birthAt) {
      data.birthAt = new Date(birthAt);
    }

    if (email) {
      data.email = email;
    }

    if (name) {
      data.name = name;
    }

    if (password) {
      data.password = password;
    }
    if (role) {
      data.role = role;
    }

    const salt = await bcrypt.genSalt();
    password = await bcrypt.hash(String(password), salt);

    return await this.prisma.users.update({
      data,
      where: {
        id,
      },
    });
  }

  async delete(id: number) {
    await this.exists(id);
    return await this.prisma.users.delete({
      where: {
        id,
      },
    });
  }

  async exists(id: number) {
    if (await this.prisma.users.count({ where: { id } })) {
      throw new Error('Usuario ${id} não encontrado');
    }
  }
}
