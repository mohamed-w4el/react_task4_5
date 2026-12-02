import React from "react";

function Cart(props) {
	return (
		<div>
			<h2 className="text-center">Cart</h2>
			<h3 className="text-center">All Data</h3>
			{props.allData.map((person) => {
				return (
					<div>
						<h4>
							My name is {person.fName} {person.lName}
						</h4>
						<h4 style={{ color: person.color }}>My favorite Color is {person.color}</h4>
						<h5>My id is {person.id}</h5>
						<hr />
					</div>
				);
			})}
		</div>
	);
}

export default Cart;
