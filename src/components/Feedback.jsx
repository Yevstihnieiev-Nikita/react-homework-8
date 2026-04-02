import React, { Component } from "react";
import Stats from "./Stats.jsx";

class Feedback extends Component {
  state = {
    good: 0,
    neutral: 0,
    bad: 0,
  };

  increaseGood = () => {
    this.setState((prevState) => {
      return {
        good: prevState.good + 1,
      };
    });
  };

  increaseNeutral = () => {
    this.setState((prevState) => {
      return {
        neutral: prevState.neutral + 1,
      };
    });
  };

  increaseBad = () => {
    this.setState((prevState) => {
      return {
        bad: prevState.bad + 1,
      };
    });
  };

  render() {
    return (
      <div>
        <h1>Please leave feedback</h1>

        <button onClick={this.increaseGood}>Good</button>
        <button onClick={this.increaseNeutral}>Neutral</button>
        <button onClick={this.increaseBad}>Bad</button>

        <Stats
          good={this.state.good}
          neutral={this.state.neutral}
          bad={this.state.bad}
        />
      </div>
    );
  }
}

export default Feedback;
