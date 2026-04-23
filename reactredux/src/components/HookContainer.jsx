import React from 'react'
//useSelector hhook for state function
import { useSelector } from 'react-redux'
//useDispatch hook for dispatch
import { useDispatch } from 'react-redux'
import { orderPizza } from './redux'
function HookContainer() {
  const pizzaBase = useSelector(state=> state.pizzaBase)
  //console.log(pizzaBase)
  //console.log(useDispatch())// => we will see the dispatch function
  const dispatch = useDispatch()
  
  return (
    <div className='container'>
        <h2 className='text'>Number of Pizza Base available - {pizzaBase}</h2>
        <button className='btn' onClick={()=>dispatch(orderPizza())}>Order Pizza</button>
    </div>
  )
}

export default HookContainer