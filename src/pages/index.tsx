import Header from "@/components/Header";
import Router from "next/router";
import { useEffect, useState } from "react";

export default function Spinner() {
  const [buttonTitle, setButtonTitle] = useState("");

  useEffect(() => {
    if (window.localStorage.getItem("completed")) {
      setButtonTitle("Make a New Prediction");
    } else {
      setButtonTitle("Complete Psychological Profile");
    }
  });

  const buttonRoute = () => {
    if (window.localStorage.getItem("completed")) {
      Router.push("/spinner");
      return;
    }
    Router.push("/questionaire");
  };
  return (
    <>
      <Header />
      <div className="home-content">
      </div>
    </>
  );
}
