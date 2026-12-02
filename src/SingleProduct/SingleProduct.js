import React from "react";
import Navbar from "../Home/Navbar";
import Product from "./Product";
import { ScrollRestoration } from "react-router";

function SingleProduct() {
	return (
		<div>
			<Navbar />
			<br />
			<br />
			<br />
			<br />
			<Product />

			<ScrollRestoration />
		</div>
	);
}

export default SingleProduct;
