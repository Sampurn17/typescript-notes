class Chai {
    flavour: string;
    price: number
    // constructor(flavour:string, price:number){
    //     this.flavour = flavour
    //     this.price = price
    // }
    constructor(flavour:string, price:number){
        this.flavour = flavour
        this.price = price
    }

}
const masalaChai = new Chai("Ginger",20)
masalaChai.flavour = "MASALA"


//access modifier
class Chai2{
    public flavor: string = "Masala"

    private secretIngredients = "ABCD"
    

    reveal(){
        return this.secretIngredients //pl
    }
}

// const c = new Chai()
// // //secret 
// // c.reveal()

class Shop{
    protected shopName = "Chai corner"
}
class Branch extends Shop{
    getName(){
        return this.shopName //ok
    }
}

class Walet{
    // # for private
    #balance = 100
    getBalance(){
        return this.#balance
    }
}
const w = new Walet()

class Cup{
    readonly capacity: number = 250

    constructor(capacity: number){
        this.capacity = capacity
    }
}


class Function312{
    private _sugar = 2;
    get sugar(){
        return this._sugar
    }
    set sugar(value:number){
        if(value >5) throw new Error("too much");
        this._sugar = value;

    }
}
const cd = new Function312()
cd.sugar = 3


class New1{
    static shopName = "coffeehouse"
    constructor(public flavour: string){}
}
console.log(New1.shopName);
abstract class Drink{
    abstract make(): void
}

class MyChai extends Drink{
    make(){
        console.log("chai making");
        
    }
}
class Heater{
    heat(){}
}
class ChaiMaker{
    constructor(private heater:Heater){}
    make(){
        this.heater.heat
    }
}