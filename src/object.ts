const chai  = {
    name: "Masala chai",
    price: 20,
    isHot: true
}
// {
//     name: string;
//     price: number;
//     isHot: boolean
// }
let tea:{
    name: string;
    price: number;
    isHot: boolean
}
tea = {
    name: "Ginger Tea",
    price:25,
    isHot:true

}
type Tea = {
    name: string;
    price: number;
    ingredients: string[]
}

const adrakChai: Tea = {
    name: "Adras",
    price:25,
    ingredients:["ginger","other"]
}
type Cup = {size: string};
let smallCup: Cup = {size: "200ml"}
let bigCup = {size:"500ml", material:"steel"}
smallCup = bigCup;
type Brew = {brewTime: number}
const coffee ={brewTime:5,beans:"arabics"}
const chaiBrew: Brew = coffee;
type Item = {name: string, quantity:number}
type Address = {street: string, pin:number}

type Order= {
    id: string;
    items: Item[];
    address: Address
}
type Chai =  {
    name:string;
    price: number;
    isHot: boolean
}
const updateChai = ( updates:Required<Chai>)=>{
    console.log("updating chai with ",updates)
}

// s
type Chai1 = {
    name: string;
    price: number;
    isHot:boolean;
    ingredients: string[]

}

type BasicChaiInfo = Pick<Chai, "name"|"price">;

const chaiInfo: BasicChaiInfo = {
    name:"Lemon",
    price:45

}

type ChaiNew = {
    name: string;
    price: number;
    isHot:boolean;
    secretIngredients: string[]
}
type PublicChai = Omit<Chai, "secretIngredients">;


