import { Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { RegisterDto } from './dto/registerUser.dto.js';
import bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService) {}
    async registerUser(registerUserDto: RegisterDto) {
        console.log('registerDto', registerUserDto)

        const saltRounds = 10;
        const hash = await bcrypt.hash(registerUserDto.password,saltRounds)
        // logic for user register
        /**
         * 1. check if email already exists
         * 2. hash the password
         * 3. store the user into db
         * 4. generate jwt token
         * 5. send token in response
         */

        return this.userService.createUser({ ...registerUserDto, password: hash})
    }
}
