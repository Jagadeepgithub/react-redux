//here we have to create action creators

import { FETCH_ERROR, FETCH_REQUEST, FETCH_SUCCESS } from "./ProductTypes";
import axios from 'axios'

export const fetchRequest = () => {
    return{
        type:FETCH_REQUEST
    }
}

//here once the total data is success i need the data
export const fetchSuccess = (products) => {
    return{
        type:FETCH_SUCCESS,
        //so we will write here the data to be fetch in API
        payload:products
    }
}//here we need error we we get eerror from fetching an api
export const fetchError = (error) => {
    return{
        type:FETCH_ERROR,
        payload:error
    }
}


//this action is using by= thunk and axios returning an action
export const fetchProducts =()=>{
    return (dispatch)=>{
        //here i want it should fetch from reques loading
        dispatch(fetchRequest())
        axios.get('https://fakestoreapi.com/products')
        .then(res=>{
            //console.log(res.data) 
            const products = res.data.map((product)=>product.title)
            //console.log(products) //instead of console we use fetchSuccess
            dispatch(fetchSuccess())
        }).catch(error=>{
            const errMsg = error.message
            dispatch(fetchError(errMsg))
        })
    }
}