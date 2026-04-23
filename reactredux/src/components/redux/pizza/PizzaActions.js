//we have to create action
//we have to import the types for action
import { ORDER_PIZZA } from "./PizzaTypes"
//we have to export these to use in import for other files
export const orderPizza = ()=>{
    return{
        type:ORDER_PIZZA //we have to pass constant so we use types to all constants
    }
    
}