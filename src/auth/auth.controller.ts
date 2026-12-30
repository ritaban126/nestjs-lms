import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/registerUser.dto.js';

// mein iss controller ke andar koi logic nhi rahega just rahega srif request aur response jitna sare hai jitna kaam code isme likha jaye utna hi sahi hai.

@Controller('auth')  // /auth/register
export class AuthController {

    constructor(private readonly authService: AuthService){

    }


    @Post('register')
    register(@Body() registerUserDto: RegisterDto) {
    const result = this.authService.registerUser(registerUserDto);
    return {
        message: 'user registered successfully!',
        data: result,
    };
    }
}
