import { Injectable } from "@nestjs/common";
import { UserRegistrationValidator } from "./user-registration.validator";

@Injectable()
export class UserRegistrationCommand {
    constructor(public readonly params: UserRegistrationValidator) { }
}