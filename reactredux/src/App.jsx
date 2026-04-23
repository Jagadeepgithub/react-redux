import { useState } from 'react'
import './App.css'
import PizzaBox from './components/PizzaBox'
//we will be using provider
import {Provider} from 'react-redux'
//provider should know that the it has to be pass through the react-redux
import store from './components/redux/store'
import HookContainer from './components/HookContainer'
import BurgerBox from './components/BurgerBox'
import CustomerChoice from './components/CustomerChoice'
import ProductContainer from './components/ProductContainer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={store}>
      {/*<PizzaBox/>*/}
      {/*<HookContainer/>*/}
      {/*<BurgerBox/>*/}
      {/*<CustomerChoice/>*/}
      <ProductContainer/>
    </Provider>
    
    
  )
}

export default App
