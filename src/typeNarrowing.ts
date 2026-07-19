function something(kind: string|number){
    if(typeof kind === 'string'){
        return `making ${kind}`
    }return `thats a ${kind}`
}

function checking(msg?: string){
    if(msg){
        return `Serving ${msg}`
    }
    return 'default'
}
function orderChai(size: "medium"|"small"|"large"|number){
    if(size === "small"){
        return 'its small'
    }
    if(size==='medium'||size==='large'){
        return `med or large`

    }
        return `chai size is ${size}`

}

class Nothing{
    serve(){
        return 'serving 1'
    }
}
class onething{
    serve(){
        return 'serving 2'
    }
}
function serve(chai: Nothing | onething){
    if(chai instanceof Nothing){
        return chai.serve()
    }
}

type ChaiOrder = {
    type: string
    sugar: number
}
function isChaiOrder(obj:any):obj is ChaiOrder{
    return(
        typeof obj === "object" &&
        obj !==null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number"
    )

}

function serverOrder(item:ChaiOrder|string){
    if(isChaiOrder(item)){
        return `serving ${item.type} with sigar ${item.sugar}`
    }
    return `serving not sugar ${item}`
}
type Tea = {type:"masala"; spicelevel:number}




function brew(order: MasalaChai | GingerChai){
    if("spicelevel" in order){


    }
}

function isStringArray(arr : unknwon): arr is string[]{
    
}