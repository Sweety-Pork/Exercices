import Product from "./Product";
import products from "../products";

const ProductPage = () => {
    return (
        <>
            <h1 className="center-text">Produits disponibles</h1>
            <div className="product-container">
                {products.map((product)=>{
                    return <Product product={product} key={product.id}/>
                })}
            </div>
        </>
    )
}

export default ProductPage;