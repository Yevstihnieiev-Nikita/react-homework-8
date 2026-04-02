import React, { Component } from "react";

class Stats extends Component {
  getStats = () => {
    const good = this.props.good || 0;
    const neutral = this.props.neutral || 0;
    const bad = this.props.bad || 0;
    const total = good + neutral + bad;

    return { good, neutral, bad, total };
  };

  countPositiveFeedback = () => {
    const { good, total } = this.getStats();

    if (total === 0) {
      return 0;
    }

    return Math.round((good / total) * 100);
  };

  render() {
    const { good, neutral, bad, total } = this.getStats();

    // ✅ show message if no feedback
    if (total === 0) {
      return (
        <div>
          <h2>Statistics</h2>
          <p>No feedback was given yet</p>
        </div>
      );
    }

    return (
      <div>
        <h2>Statistics</h2>
        <ul>
          <li>Good: {good}</li>
          <li>Neutral: {neutral}</li>
          <li>Bad: {bad}</li>
        </ul>
        <ul>
          <li>Total: {total}</li>
          <li>Positive Feedback: {this.countPositiveFeedback()}%</li>
        </ul>
      </div>
    );
  }
}

export default Stats;
