import { useRef } from "react";
import { useDispatch } from "react-redux";

const Control = () => {
  const dispatch = useDispatch();
  const inputElement = useRef();

  const handleIncrement = () => {
    dispatch({ type: "INCREMENT" });
  };

  const handleDecrement = () => {
    dispatch({ type: "DECREMENT" });
  };

  const handleAdd = () => {
    dispatch({ type: "ADD", payload: { num: inputElement.current.value } });
    inputElement.current.value = "";
  };

  const handleSubtract = () => {
    dispatch({ type: "SUBTRACT", payload: { num: inputElement.current.value } });
    inputElement.current.value = "";
  };


  const handleHideCounter=()=>{
    dispatch({type: "HIDE-COUNTER"})
  }

  const handleResetCounter=()=>{
    dispatch({type: "RESET-COUNTER"})
  }

  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button type="button" className="btn btn-success" onClick={handleIncrement}>
          +1
        </button>
        <button type="button" className="btn btn-danger" onClick={handleDecrement}>
          -1
        </button>
      </div>
      <br></br>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <input type="text" placeholder="Enter Number" ref={inputElement} />
        <button type="button" className="btn btn-success" onClick={handleAdd}>
          ADD
        </button>
        <button type="button" className="btn btn-danger" onClick={handleSubtract}>
          Subtract
        </button>
      </div>
      <br></br>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button type="button" className="btn btn-warning" onClick={handleHideCounter}>Hide Counter</button>
        <button type="button" className="btn btn-warning" onClick={handleResetCounter}>Reset Counter</button>
      </div>
    </>
  );
};

export default Control;
