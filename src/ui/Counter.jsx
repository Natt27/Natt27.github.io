import PropTypes from "prop-types";

import { useCallback, useEffect, useRef, useState } from "react";
import { abbreviateNumber } from "../data/AbbreviateNumber";

export default function Counter({ start = 0, end, timer = 50, head, icon }) {
  const [state, setState] = useState(null);
  const ref = useRef(start);

  const updateCounterState = useCallback(() => {
    if (ref.current < end) {
      const result = Math.ceil(ref.current + end / 200);
      if (result > end) return setState(end);
      setState(result);
      ref.current = result;
    }
    setTimeout(updateCounterState, timer);
  }, [end, timer]);

  useEffect(() => {
    updateCounterState();
  }, [updateCounterState]);

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <span className="text-3xl text-primary lg:text-5xl">{icon}</span>
      <span className="text-3xl font-semibold text-foreground lg:text-4xl">
        {abbreviateNumber(state)}
      </span>
      <h3 className="text-lg text-muted-foreground lg:text-base">{head}</h3>
    </div>
  );
}

Counter.propTypes = {
  start: PropTypes.number,
  end: PropTypes.number,
  timer: PropTypes.number,
  head: PropTypes.string,
  icon: PropTypes.node,
};
