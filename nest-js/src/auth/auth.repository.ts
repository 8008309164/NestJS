import { Injectable } from '@nestjs/common';
import { connectDB,sql} from '../config/db';

@Injectable()
export class AuthRepository {

  async getUserByEmail(email: string) {

    const pool = await connectDB();

    const result = await pool
      .request()
      .input('Email', sql.VarChar, email)
      .execute('sp_GetUserByEmail');

    return result.recordset[0];
  }

  async registerUser(user: any) {

    const pool = await connectDB();

    await pool
      .request()
      .input('Name', sql.VarChar, user.name)
      .input('Email', sql.VarChar, user.email)
      .input('Password', sql.VarChar, user.password)
      .input('Role', sql.VarChar, user.role)
      .execute('sp_RegisterUser');
  }

  async getUserById(id: number) {

  const pool = await connectDB();

  const result = await pool.request()
    .input('Id', sql.Int, id)
    .query(`
      SELECT Id, Name, Email, Password, Role
      FROM Users
      WHERE Id = @Id
    `);

  return result.recordset[0];
}
async updatePassword(id: number, password: string) {

  const pool = await connectDB();

  await pool
    .request()
    .input('Id', sql.Int, id)
    .input('Password', sql.VarChar, password)
    .execute('sp_UpdatePassword');
}

async verifyUser(id: number) {

  const pool = await connectDB();

  await pool
    .request()
    .input('Id', sql.Int, id)
    .execute('sp_VerifyUser');

}
}
