import './index.css'
function Product(props){
    const {ProductDetails}=props
    const{image,title,price,category,description}=ProductDetails
    return(
       <li>
        <img className="image" src={image}/>
        <h1 className="card-title">Title: {title}</h1>
        <p>Category: {category}</p> 
        <p className="card-description">Description: {description}</p>
        <p>Price: {price}</p>
       </li>
    )
}
export default Product;