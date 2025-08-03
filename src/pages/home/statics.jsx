import React from "react";
import StatisticItem from "./statisticItem";
import millify from "millify";

const Statics = () => {
  return (
    <div className="container py-0">
      <div className="bg-white shadow-lg rounded-xl p-5 grid grid-cols-3 gap-5 mt-[-34px] md:mt-[-48px]">
        <StatisticItem
          color="text-pink-500"
          text="Toplam Vaka"
          value={millify(704754560)}
        />
        <StatisticItem
          color="text-green-500"
          text="Toplam İyileşen"
          value={millify(674754560)}
        />
        <StatisticItem
          color="text-gray-500"
          text="Toplam Vefat"
          value={millify(710682)}
        />
      </div>
    </div>
  );
};

export default Statics;
