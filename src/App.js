import React from "react";
import Navbar from "./Home/Navbar";
import Header from "./Home/Header";
import About from "./Home/About";
import Device from "./Home/Device";
import Apped from "./Home/Apped";
import Footer from "./Home/Footer";
import Cart from "./Home/Cart";

function App() {
	const people = [
		{ id: 1, fName: "Mohamed", lName: "Wael", color: "teal" },
		{ id: 2, fName: "Mohamed", lName: "El-Hussein", color: "blue" },
		{ id: 3, fName: "Zeyad", lName: "Ahmed", color: "red" },
		{ id: 4, fName: "Sherif", lName: "Ahmed", color: "green" },
		{ id: 5, fName: "Youssef", lName: "Ahmed", color: "yellow" },
	];
	return (
		<div>
			<Navbar />
			<Header />
			<About />
			<Device />
			<Apped />
			<Footer />
			<Cart allData={people} />
		</div>
	);
}

export default App;
