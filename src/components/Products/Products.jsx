import React from "react";
import P1 from "../../assets/fanta1.png";
import P2 from "../../assets/sprite_1.png";
import P3 from "../../assets/fanta3.png";
import P4 from "../../assets/fanta2.png"
import { motion } from "framer-motion";

export const fadeUp = (delay) => {
  return {
    hidden: {
      opacity: 0,
      y: 100,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: delay,
      },
    },
  };
};

const ProductsData = [
  {
    id: 1,
    title: "Orange Fanta",
    image: P1,
    desc: "Bright, bubbly and a popular favourite, Fanta Orange is a soft drink with a tingly, fruity taste",
    delay: 0.5,
  },
  {
    id: 2,
    title: "Sprite",
    desc: "Sprite is a perfectly clear lemon-lime sparkling beverage with 100% natural flavors and no caffeine.",
    image: P2,
    delay: 0.8,
  },
  {
    id: 3,
    title: "Coca Cola",
    desc: "Coca-Cola is a popular carbonated soft drink produced by The Coca-Cola Company, a multinational corporation headquartered in Atlanta, Georgia",
    image: P3,
    delay: 1.1,
  },
  {
    id:4,
    title:"Fanta Zero",
    desc: "Fanta Zero is a sugar-free, sparkling, fruit-flavored soft drink that offers the classic Fanta orange taste without the added sugar",
    image: P4,
    delay:1.4,
  }
];

const Products = () => {
  return (
    <div className="bg-gray-100 py-8">
      <div className="container py-14">
        <motion.h1
          variants={fadeUp(0.2)}
          initial="hidden"
          whileInView="show"
          className="text-3xl font-bold text-center pb-10"
        >
          Our Products
        </motion.h1>
        {/* card section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {ProductsData.map((item) => (
            <motion.div
              variants={fadeUp(item.delay)}
              key={item.id}
              initial="hidden"
              whileInView={"show"}
              className="flex flex-col items-center justify-center p-5 max-w-[300px] mx-auto shadow-lg rounded-xl bg-white"
            >
              <img
                src={item.image}
                alt=""
                className="w-[100px] mb-4 hover:rotate-12 hover:scale-110 duration-300"
              />
              <div className="text-center space-y-2">
                <h1 className="text-2xl font-bold font-handwriting text-center">
                  {item.title}
                </h1>
                <p className="text-center text-sm text-gray-600">{item.desc}</p>
                <button className="!mt-5 border-2 border-primary text-primary px-6 py-2 rounded-md hover:bg-primary hover:text-white duration-200">
                  Buy Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
