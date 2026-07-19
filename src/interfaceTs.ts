type ChaiOrder = {
    type: string;
    sugar: number;
    strong: boolean;
}

function makeChai(order: ChaiOrder){
    console.log(order);
}
function serveChai(order: ChaiOrder){
    console.log(order);

}
interface TeaRecipe  {
    water:number;
    milk: number;
}

class ABCD implements TeaRecipe{
    water = 100;
    milk = 50;
}

interface CupSize{
    size: "small"|"large"
}

class Chai implements CupSize{
    size: "small"|"large" ="large"
}

type TeaType = "masala" | "ginger"|"lemon"

function orderChai(t:TeaRecipe){
    console.log(t);
}
type BaseChai = {teaLeaves:number}
type Extra = {masala: number}

type MasalaChai = BaseChai & Extra

const cup: MasalaChai = {
    teaLeaves: 2,
    masala:1
}

type User = {
    username: string;
    bio?: string
}

const u1: User = {username:"Sampurn"}
const u2: User = {username:"acb",bio:"adad"}

type Config = {
    readonly appName: string,
    version:number
}

const cfg : Config={
    appName: "app",
    version: 1
}