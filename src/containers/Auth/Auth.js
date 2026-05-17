import React, { Component } from "react";
import Input from "../../components/UI/Input/Input";
import Button from "../../components/UI/Button/Button";
import classes from "./Auth.css";
import { connect } from "react-redux";
import * as actions from "../../store/actions/index";
import Spinner from "../../components/UI/Spinner/Spinner";
import { Redirect } from "react-router-dom";
import { updateObject, checkValidity } from "../../shared/utility";

class Auth extends Component {
  state = {
    controls: {
      email: {
        elementType: "input",
        elementConfig: {
          type: "e-mail",
          placeholder: "Your E-Mail",
        },
        value: "",
        validation: {
          required: true,
          isEmail: true,
        },
        valid: false,
        touched: false,
      },
      password: {
        elementType: "input",
        elementConfig: {
          type: "password",
          placeholder: "Password",
        },
        value: "",
        validation: {
          required: true,
          minLength: 6,
        },
        valid: false,
        touched: false,
      },
      confirmPassword: {
        elementType: "input",
        elementConfig: {
          type: "password",
          placeholder: "Confirm Password",
        },
        value: "",
        validation: {
          required: true,
          minLength: 6,
        },
        valid: false,
        touched: false,
      },
    },
    submitDisabled: true,
    isSignUp: true,
  };

  inputChangeHandler = (event, controlName) => {
    const updatedControls = updateObject(this.state.controls, {
      [controlName]: updateObject(this.state.controls[controlName], {
        value: event.target.value,
        valid: checkValidity(
          event.target.value,
          this.state.controls[controlName].validation
        ),
        touched: true,
      }),
    });
    let submitVal = this.state.submitDisabled;
    if (
      this.state.isSignUp &&
      updatedControls.password.value ===
        updatedControls.confirmPassword.value &&
      updatedControls.confirmPassword.value.length >= 6
    ) {
      submitVal = false;
    }
    if (
      this.state.isSignUp &&
      updatedControls.password.value !== updatedControls.confirmPassword.value
    ) {
      submitVal = true;
    }
    this.setState({ controls: updatedControls, submitDisabled: submitVal });
  };

  onSubmitHandler = (event) => {
    event.preventDefault();
    this.props.onAuth(
      this.state.controls.email.value,
      this.state.controls.password.value,
      this.state.isSignUp
    );
  };

  switchAuthHandler = () => {
    const switchVal =
      !this.state.isSignUp &&
      this.state.controls.password.value !==
        this.state.controls.confirmPassword.value;
    this.setState((prevState) => {
      return {
        isSignUp: !prevState.isSignUp,
        submitDisabled: switchVal,
      };
    });
  };

  componentDidMount() {
    if (!this.props.buildingBurger && this.props.authRedirectPath !== "/") {
      this.props.onSetAuthRedirectPath();
    }
  }

  render() {
    let formElements = [];
    for (let key in this.state.controls) {
      formElements.push({
        id: key,
        config: this.state.controls[key],
      });
    }
    if (!this.state.isSignUp) {
      formElements = formElements.filter(
        (formElement) => formElement.id !== "confirmPassword"
      );
    }
    let form = formElements.map((formElement) => (
      <Input
        key={formElement.id}
        elementType={formElement.config.elementType}
        elementConfig={formElement.config.elementConfig}
        value={formElement.config.value}
        shouldValidate={formElement.config.validation}
        invalid={!formElement.config.valid}
        touched={formElement.config.touched}
        changed={(event) => this.inputChangeHandler(event, formElement.id)}
      />
    ));

    if (this.props.loading) {
      form = <Spinner />;
    }

    let errorMessage = null;
    if (this.props.error) {
      errorMessage = this.props.error;
    }

    if (this.props.isAuthenticated) {
      errorMessage = <Redirect to={this.props.authRedirectPath} />;
    }

    let passwordMatchError = null;
    if (
      this.state.submitDisabled &&
      this.state.controls.confirmPassword.touched
    ) {
      passwordMatchError = (
        <p style={{ color: "red" }}>The passwords do not match!</p>
      );
    }

    return (
      <div className={classes.Auth}>
        <form onSubmit={this.onSubmitHandler}>
          <p style={{ color: "red" }}>{errorMessage}</p>
          {form}
          {passwordMatchError}
          <Button btnType="Success" disabled={this.state.submitDisabled}>
            SUBMIT
          </Button>
        </form>
        <Button btnType="Danger" clicked={this.switchAuthHandler}>
          Switch to {this.state.isSignUp ? "Sign-in" : "Sign-up"}
        </Button>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    loading: state.auth.loading,
    error: state.auth.error,
    isAuthenticated: state.auth.token !== null,
    buildingBurger: state.burgerBuilder.building,
    authRedirectPath: state.auth.authRedirectPath,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    onAuth: (email, password, isSignUp) =>
      dispatch(actions.auth(email, password, isSignUp)),
    onSetAuthRedirectPath: () => dispatch(actions.setAuthRedirectPath("/")),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Auth);
