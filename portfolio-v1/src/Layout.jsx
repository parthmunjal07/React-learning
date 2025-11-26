import React from "react";
import Home from "./components/Home/Home";
import Header from "./components/Header/Header";

function Layout() {
  return (
    <>
      <Header />
      <section id="Home">
        <Home />
      </section>
      <section id="Skills">
        <h2 className="text-5xl underline italic font-serif text-center my-5">Skills</h2>
        <ul className="list-disc list-inside">
          <li>JavaScript</li>
          <li>React</li>
          <li>CSS</li>
          <li>HTML</li>
        </ul>
      </section>
      <section id="Projects"></section>
      <section id="Experience"></section>
      <section id="Connect"></section>
    </>
  );
}

export default Layout;
