import type { Response } from 'express';
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { UserRegistrationHanlder } from './user-registration.handler';
import { UserRegistrationValidator } from './user-registration.validator';
import { UserRegistrationCommand } from './user-registration.command';

@Controller('/users')
export class UserRegistrationController {
    constructor(private readonly handler: UserRegistrationHanlder) { }
    @Post()
    async handle(@Body() body: UserRegistrationValidator, @Res() res: Response) {
        const command = new UserRegistrationCommand(body);
        await this.handler.handle(command);
        return res
            .status(HttpStatus.CREATED)
            .json({ message: 'User Registered successfully' });
    }
}
