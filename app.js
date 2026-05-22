class Person{
    constructor(surname,name){
        this.surname=surname
        this.name=name
    }
    changeName(newName){
        this.name=newName
    }
}
class Admin extends Person{
    constructor(surname,name,role,salary){
        super(surname,name);
            this.role=role
            this.salary=salary
    }
}
class Plarey extends Admin{
    constructor(surname,name,role,salary,id){
    super(surname,name,role,salary)
    this.id=id
    }
}
 
let person=new Person("js","s")
console.log(person);
person.changeName("tt")
console.log(person);

let admin=new Admin("js","js",1,10)
admin.changeName("tt")
console.log(admin);
console.log(admin);

let player=new Plarey("js","s",1,10,2)
console.log(player);
player.changeName("tt")
console.log(player);











































// class Person{
//     constructor(surname,name){
//         this.surname=surname
//         this.name=name
//     }
// }
// class Admin extends Person{
//     constructor(surname,name,role,salary){
//         super(surname,name);
//             this.role=role
//             this.salary=salary
//     }
// }
// class Plarey extends Admin{
//     constructor(surname,name,role,salary,id){
//     super(surname,name,role,salary)
//     this.id=id
//     }
// }
// let person=new Person("js","s")
// console.log(person);
// let admin=new Admin("js","js",1,10)
// console.log(admin);
// let player=new Plarey("js","s",1,10,2)
// console.log(player);



//adi yasi deyismek
// class User{
//     constructor(username,age,gender){
//         this.username=username;
//         this.age=age;
//         this.gender=gender;
//     }
// }
// let student1=new User("john",20);
// console.log(student1);
// let student2=new User("doe",25);
// console.log(student2);
// let student3=new User("anna",30);
// console.log(student3);




//yasi 1 vahid artir
// class User{
//     constructor(username,age,gender){
//         this.username=username;
//         this.age=age;
//         this.gender=gender;
//     }
//     celebrateBirthday(age){
//        this.age++    
//     }
// }
// let student1=new User("john",20);
// student1.celebrateBirthday()
// console.log(student1.age);
// let student2=new User("doe",25);
// student2.celebrateBirthday()
// console.log(student2.age);
// let student3=new User("anna",30);
// student3.celebrateBirthday()
// console.log(student3.age);


