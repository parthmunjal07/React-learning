import React from "react";

function Home() {
  return (
    <div className="flex flex-wrap justify-center items-center gap-20 p-10 ">
      <div className="flex-1 p-5">
        <h1 id="heroTitle" className="font-momo-trust-display text-center text-5xl p-5">
          Hey, I'm Parth - A Frontend Developer
        </h1>
        <h2 className="text-xl font-ubuntu text-center mt-4">
            I am a developer who thinks in components and builds with purpose. From college canteen management systems to e-commerce platforms, I'm learning React, mastering DSA, and documenting my growth through code and content.
        </h2>
      </div>
      <div>
        <img src="src/assets/images/Parth.jpg" alt="Parth's Image" className="w-75 border-b-5 border-gray-300 rounded-2xl " />
      </div>
    </div>
  );
}

export default Home;
