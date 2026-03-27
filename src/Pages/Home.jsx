import React from "react";
import Header from "../Components/Header";
import ProductCard from "../Components/ProductCard";

function Home() {
  return (
    <>
      <Header />
      <section className="py-5">
        <div className="container">
          <ProductCard />
        </div>
      </section>
    </>
  );
}

export default Home;
