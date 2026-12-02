import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AllAbout from "./About/AllAbout";
import Products from "./Products/Products";
import SingleProduct from "./SingleProduct/SingleProduct";
import { createBrowserRouter, RouterProvider } from "react-router";

const routes = createBrowserRouter([
	{
		path: "/",
		element: <App />,
	},
	{
		path: "about",
		element: <AllAbout />,
	},
	{
		path: "products",
		element: <Products />,
	},
	{
		path: "products/:id",
		element: <SingleProduct />,
	},
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={routes} />);
