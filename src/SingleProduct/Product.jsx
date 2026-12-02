import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

function Product() {
	const { id } = useParams();
	const [product, setProduct] = useState([]);
	const navigate = useNavigate();

	useEffect(() => {
		axios.get(`https://dummyjson.com/products/${id}`).then((result) => {
			setProduct(result.data);
		});
	}, []);

	return product.length == 0 ? null : (
		<div>
			<div className="container">
				<div className="row">
					<div className="col-md-6">
						<img
							className="w-100"
							src={product.images[0]}
							alt={`${product.title}'s image`}
						/>
					</div>
					<div className="col-md-6 text-center">
						<h2 className="mt-5">{product.title}</h2>
						<h3 className="mt-5">Category: {product.category}</h3>
						<h3 className="mt-5">Price: {product.price}</h3>
						<h4 className="mt-5">Rating: {product.rating} of 5</h4>
						<h6 className="mt-5">Discount: {product.discountPercentage}%</h6>
						<button className="form-control btn btn-dark" onClick={() => navigate(-1)}>
							Back to Products
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Product;
