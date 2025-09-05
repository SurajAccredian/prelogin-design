import React, { useEffect } from "react";
import Wrapper from "../Wrappers/Wrapper";
import { Stats } from "../Home";
import Alumines from "./alumines/alumines";
import WatchStories from "./watch-stories/watch-stories";
import USP from "./usp/usp";
import Companies from "./companies";
import Hero from "./hero";

export default function SuccessStories() {
  useEffect(() => {
    document.title = 'Success Stories | Accredian';
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Wrapper>
        <Hero />
        <USP />
        <Stats />
        <WatchStories />
        <Companies />
        <Alumines />
      </Wrapper>
    </>
  );
}
