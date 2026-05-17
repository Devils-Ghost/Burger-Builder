import React from "react";
import Aux from "../../../hoc/Aux-hoc/Aux-hoc";
import Button from "../../UI/Button/Button";

const orderSummary = (props) => {
  const ingredientSummary = Object.keys(props.ingredients).map((igKey) => {
    return (
      <li key={igKey}>
        <span style={{ textTransform: "capitalize" }}>{igKey}</span>:{" "}
        {props.ingredients[igKey]}{" "}
      </li>
    );
  });

  return (
    <Aux>
      <h3>Order Summary</h3>
      <p>A delicious burger with the following ingredients:</p>
      <ul>{ingredientSummary}</ul>
      <p>
        <strong>Total Price: {props.price.toFixed(2)}</strong>
      </p>
      <p>Proceed to checkout?</p>
      <Button btnType="Danger" clicked={props.cancelledPurchase}>
        Cancel
      </Button>
      <Button btnType="Success" clicked={props.continuedPurchase}>
        Continue
      </Button>
    </Aux>
  );
};

export default orderSummary;
