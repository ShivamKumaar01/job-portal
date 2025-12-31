import { Injectable } from "@nestjs/common";
import { RegisterOrganizationValidator } from "./register-organization.validator";

@Injectable()
export class RegisterOrganizationCommand {
    constructor(public readonly params: RegisterOrganizationValidator) { }
}