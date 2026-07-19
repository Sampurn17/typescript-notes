let response: any = "42";
//forcefull assertion
let numericLength:number = (response as string).length
type Book = {
    name:string
}

let bookString = `{"name":"atomic habits"}`;
let bookObject = JSON.parse(bookString) 

console.log(bookObject);

const inputElement = document.getElementById("username") as HTMLInputElement;

let value:any
value = "chai"
value = [1,2,4]
value = 2.6
value.toUppercase();

try{

}catch(error){
    if(error instanceof Error){
        console.log(error.message)
    }
    console.log("error",error)

}

const data:unknown = "chai aur code"
const strData: string = data as string 

type Role = "admin"|"user"

function redirectBasedOnRole(role: Role):void{
    if(role === "admin"){
        console.log("redirecting to admin dashboard");
        return;
    }
    if(role==="user"){
        console.log("redirecting to user dashboard");
        return;
    }
    role;  //never
}
function neverReturn():never{
    while(true){

    }

}