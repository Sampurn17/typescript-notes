const chaiFlavours: string[] = ["Masala","Adrak"]
const chaiPrice: number[] = [10,20]
const rating: Array<number> = [4.5,5.0]

type Chai = {
    name: string;
    price: number
}
const menu: Chai[] = [
    {name:"Masala", price:15},
    {name:"Ginger",price:20},
]
//read only array
const cities: readonly string[] =["delhi","NYC"];
// multi dimension Arrays
const table: number[][] = [
    [1,2,3],
    [4,5,6]
]
//tuples
let chaiTuple: [string,number];
chaiTuple = ["masala",20]
// chaiTuple = [20,"masala"] - WRONG!
let userInfo: [string,number,boolean?]
userInfo = ["hitesh",100]
userInfo = ["hitesh",100,true]

const location: readonly[number,number] = [28.66,32.22]
const chaiItems: [name:string, price:number]=["masala",25]

enum CupSize{
    SMALL,
    MEDIUM,
    LARGE
}
const size = CupSize.LARGE

enum Status{
    PENDING = 100,
    SERVED, //101 AUTOMATIC
    CANCELLED //102 AUTOMATICALLY
}

enum ChaiType  {
    MASALA = "masala",
    GINGER = "ginger"
}

function makeChai(type: ChaiType){
    console.log(`Making: ${type}`)
}

makeChai(ChaiType.GINGER)
// makeChai("masala")

enum RandomEnum {
    ID = 1,
    NAME = "chai"
}
// enum ke saath const bhi lga skte hai
const enum Sugars{
    LOW = 1,
    MEDIUM = 2,
    HIGH = 3
}
const s= Sugars.LOW

let t:[string, number] = ["chai",10]
t.push("extra")
