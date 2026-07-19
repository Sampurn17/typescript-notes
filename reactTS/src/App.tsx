
import './App.css'
import { Card } from './components/Card.tsx';
import { ChaiCard } from './components/ChaiCard';
import { ChaiList } from './components/ChaiList';
import {Counter} from './components/Counter'
import { OrderForm } from './components/OrderForm.tsx';

import type {Chai} from "./types.ts";
const menu: Chai[]=[
  {id:1,name:"MASALA",price:25},
  {id:2, name:"Ginger",price:50}
]
function App() {
  return (
    <>
    
        <div>
          <h1>Get started</h1>
          <ChaiCard
          name="earphone"
          price={2424}
          />
          <ChaiCard
          name="IPhone"
          price={2424}
          />

        </div>
        <div>
          <Counter/>
        </div>
        <div>
          <ChaiList items={menu}/>
        </div>
        <div>
          <OrderForm
          onSubmit={(order)=>{
            console.log("placed", order.name,order.cups)
          }}/>

        </div>
        <div>
          <Card
          title = "TypeS learner"
          footer = {<button>Order noW</button>}/>
        </div>
     
    </>
  )
}

export default App
