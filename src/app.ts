type Student = {
    name: string,
    age: number,
    session: number,
    id: number,
    isMarried: boolean,
    email: string,
    hobbies: [string, string, string],
    contact: [number, string] // tuples
}

const john: Student = {
    name: "John",
    age: 23,
    session: 2018 - 19,
    id: 348073,
    isMarried: false,
    email: "example@gmail.com",
    hobbies: ["Coding", "Gaming", "Reading"],
    contact: [2042048028, "example@gmail.com"]
}
const output = (john: Student): void => {
    console.log(`Hello, This is ${john.name}`);
    console.log(`My age is ${john.age}`);
    console.log(`My BSc session was ${john.session}`);
    console.log(john.id);
    console.log(john.isMarried);
    console.log(john.email);
    console.log(john.contact);
    console.log(john.hobbies);
}
output(john)