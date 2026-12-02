import React, { useEffect, useState } from "react";
import Navbar from "../Home/Navbar";
import axios from "axios";
import { Link, NavLink } from "react-router";

function AllProducts() {
	const [data, setData] = useState([]);
	const [search, setSearch] = useState("");
	const getData = (event) => {
		setSearch(event.target.value);
	};

	useEffect(() => {
		axios.get("https://dummyjson.com/products").then(function (result) {
			setData(result.data.products);
		}, []);
	});

	return (
		<div>
			<div className="container">
				<div className="row">
					<input
						onChange={getData}
						type="text"
						placeholder="Search..."
						className="form-control my-4"
					/>
				</div>
			</div>
			<div className="container">
				<div className="row">
					{data.map((product) => {
						return search == "" ? (
							<div className="col-md-4 text-center mb-5">
								<img
									className="w-100"
									src={product.images[0]}
									alt={`product${product.id}`}
								/>
								<h4>{product.title}</h4>
								<h5>{product.price}</h5>
								<h5>{product.id}</h5>
								<Link
									className="form-control btn btn-dark"
									to={`/products/${product.id}`}>
									Details
								</Link>
							</div>
						) : product.id.toString().includes(search) ||
						  product.title.toLowerCase().includes(search.toLowerCase()) ? (
							<div className="col-md-4 text-center mb-5">
								<img
									className="w-100"
									src={product.images[0]}
									alt={`product${product.id}`}
								/>
								<h4>{product.title}</h4>
								<h5>{product.price}</h5>
								<h5>{product.id}</h5>
								<Link
									className="form-control btn btn-dark"
									to={`/products/${product.id}`}>
									Details
								</Link>
							</div>
						) : null;
					})}
				</div>
			</div>
		</div>
	);
}

export default AllProducts;
