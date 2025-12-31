import type { Response } from 'express';
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { RegisterOrganizationCommand } from './register-organization.command';
import { RegisterOrganizationHanlder } from './register-organization.handler';
import { RegisterOrganizationValidator } from './register-organization.validator';

@Controller('/organizations')
export class RegisterOrganizationController {
    constructor(private readonly handler: RegisterOrganizationHanlder) { }
    @Post()
    async handle(@Body() body: RegisterOrganizationValidator, @Res() res: Response) {
        const command = new RegisterOrganizationCommand(body);
        await this.handler.handle(command);
        return res
            .status(HttpStatus.CREATED)
            .json({ message: 'organization created successfully' });
    }
}
