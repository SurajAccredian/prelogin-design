import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Wrapper } from "../../Components/Wrappers";
import { userActions } from "../../store/reducers/user";
import MasterForm from "./Master Form/MasterForm";

function Master() {
  const dispatch = useDispatch();
  const openLoginModal = () => {
    dispatch(userActions.setLoginType("master"));
    dispatch(userActions.openLoginModal("login"));
    console.log("OpenLogin");
  };
  return (
    <>
      <Wrapper>
        <MasterForm />
      </Wrapper>
    </>
  );
}

export default Master;
