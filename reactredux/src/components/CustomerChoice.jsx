import React from 'react'
import { useState } from 'react';
//we have to connect react and redux by this component
import { connect } from 'react-redux';
import { orderBurger } from './redux/burger/BurgerAction';


function CustomerChoice(props) {
  const [number,setNumber] = useState(1)
  
  return (
    <div className='container'>
        <h2 className='text'>Number of Burger buns available - {props.burgerBuns}</h2>
        <input type="text" className='input-field' placeholder='Enter your number' value={number} onChange={e=>setNumber(e.target.value)}/>
        <button className='btn' onClick={()=>props.orderBurger(number)}>Order Burger</button>
    </div>
    
    
  )
}
//we have to use map state props beacause we have to state the action and dispatch
//100 should be decresed when the order the state changes
const mapStateToProps = (state)=>{ //here we rae p0assing redux state in props
  return{
    burgerBuns:state.burger.burgerBuns//here proprty wt we gave in statte we should give that 
  }
}
//here we have to gave to access to the dispacth
//it is also a function
const mapDispatchToProps = (dispatch)=>{
    //bybgiving dis[atch as an argument
    //maps action creators to a prop in a acomponent
    return{
      orderBurger: (number) => dispatch(orderBurger(number))
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(CustomerChoice)