import "./App.css"
import { ChaiCard } from './components/ChaiCard'
import { Counter } from "./Counter"

import useFetch from "./hooks/useFetch";


interface User {
  id: number;
  name: string;
  email: string;
}

  

import type {Chai } from "./types"
import ChaiList from "./components/ChaiList"
import { OrderForm } from "./components/OrderForm"
import Card from "./components/Card"


const menu: Chai[] = [
    {id:1,name:"Masala",price:30},
    {id:2,name:"Mango",price:40},
    {id:3,name:"Pineapple",price:50}
]
const App = () => {
const { data, loading, error } = useFetch<User[]>(
    "https://jsonplaceholder.typicode.com/users"
  );

   if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;
  return (
  <>
   <div>
      <ChaiCard name="harsh" price={500} />
            <ChaiCard name="cookies" price={200} />
                  <ChaiCard name="iphone" price={80000} />


    </div>
    <div>
      <Counter/>
              <ChaiList items={menu} />

    </div>
    <div>
      <OrderForm onSubmit={(order) => console.log("placed order",order.name,order.cups)}/>
    </div>

    <div>
      <Card title="card title" footer={<button>card footer</button>}>
        <p>card children</p>
      </Card>
    </div>

    <div>
<h1>Users</h1>

      {data?.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  </>
  )
}

export default App
