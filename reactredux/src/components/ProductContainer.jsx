import React, { useEffect } from 'react'
import { fetchProducts } from './redux'
import { useDispatch, useSelector } from 'react-redux'
//import { connect } from 'react-redux' //for using hooks we no need connect

//tjis is by using mapState to props and mapdispatch to props
/*function ProductContainer({productsData,fetchProducts}) {
    useEffect(()=>{
        fetchProducts()

    },[])
  return (
    <div>
        {productsData.loading && <p>Loading...</p>}
        {productsData.error && <p>{productsData.error}</p>}
        {productsData.products && <p>{productsData.products.map(title => <p>{title}</p>)}</p>}
    </div>
  )
}
const mapStateToProps = state =>{
    return{
        productsData:state.product
    }
}

const mapDispatchToProps = dispatch=>{
    return{
        fetchProducts:()=>dispatch(fetchProducts())
    }
}
export default connect(mapStateToProps,mapDispatchToProps)(ProductContainer) */

//using hooks
function ProductContainer(){
    const productsData= useSelector(state=>state.product)
    const dispatch= useDispatch()
    useEffect(()=>{
        dispatch(fetchProducts())
    },[])
    return(
        <div>
            {productsData.loading && <p>Loading...</p>}
            {productsData.error && <p>{productsData.error}</p>}
            {productsData.products && productsData.products.length > 0 && (
                <ul>
                    {productsData.products.map((title, index) => (
                        <li key={index}>{title}</li>
                    ))}
                </ul>
            )}
        </div>

    )
}
export default ProductContainer