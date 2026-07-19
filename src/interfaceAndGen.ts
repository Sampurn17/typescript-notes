interface Chai{
    flavor: string
    price: number
    milk?:boolean;

}
const masala:Chai = {
    flavor: "spicy",
    price: 30
}

interface Shop{
    readonly id:number
    name: string
}

const s:Shop = {id:1,name:"Chaicode caffe"}
interface DiscountCalculator{
    (price: number):number
}

const apply50:DiscountCalculator = (p)=> p*0.5

interface TeaMachine{
    start(): void
    stop():void
}

const machine: TeaMachine={
    start(){
        console.log("start");
    },
    stop(){
        console.log("stop");
        
    }
}

//index signature

interface ChaiRatings{
    [flavour: string]:number
}
const ratings: ChaiRatings = {
    masala: 4.5,
    ginger: 4.5,

}

//interfaces can be doubled (interfaces merge)
interface User{
    name: string
}

interface User{
    age: number
}

const u: User = {
    name:"Sampurn",
    age: 34
}

interface A {a:string}
interface B {b:string}

interface C extends A,B{}

//genrics
//generics are also templates
// makes codes reusable

function wrapInArray<T>(item: T):T[]{
    return [item]
}

wrapInArray("masala")
wrapInArray(32)
function pair<A,B>(a:A,b:B):[A,B]{
    return [a,b]
}

pair("masala","test")
interface Box<T>{
    content:T
}


const numberBox: Box<number> = {content:10}
const stringBox: Box<string> ={content:"sam"}

interface ApiPromise<T>{
    status:number,
    data: T
}

const res: ApiPromise<{flavor:string}> = {
    status:200,
    data: {flavor:"anything relevant"}
}

