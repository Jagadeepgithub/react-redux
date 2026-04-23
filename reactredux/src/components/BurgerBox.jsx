import React from 'react'

//we have to connect react and redux by this component
import { connect } from 'react-redux';
import { orderBurger } from './redux/burger/BurgerAction';


function BurgerBox(props) {
  console.log(props);
  
  return (
    <div className='container'>
        <h2 className='text'>Number of Burger buns available - {props.burgerBuns}</h2>
        <button className='btn' onClick={props.orderBurger}>Order Burger</button>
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
      orderBurger: () => dispatch(orderBurger())
    }
}

export default connect(mapStateToProps,mapDispatchToProps)(BurgerBox)