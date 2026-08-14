import { customerinfo } from "./cusomerinfo.type";
import { faker } from "@faker-js/faker";

export function getCustomerInfo(): customerinfo {
    return {
        title: "Mr",
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        emailAddress: faker.internet.email(),
        password: "Test@123",
        date: faker.date.birthdate({ min: 18, max: 65 }).getDate().toString(),
        month: faker.date.birthdate({ min: 18, max: 65 }).getMonth().toString(),
        year: faker.date.birthdate({ min: 18, max: 65 }).getFullYear().toString()
    };
}