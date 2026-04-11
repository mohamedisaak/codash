import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

export default function Hero() {
  return (
    <div className="w-full relative h-screen overflow-hidden">
      <Image
        src={"/bg-6.jpg"}
        alt="hero"
        width={1000}
        height={1000}
        className="w-full h-full object-cover absolute inset-0"
      />
      <div className="absolute w-full flex flex-col items-center mt-24">
        <h2 className="font-bold text-7xl">Start Your</h2>
        <h2 className="font-bold text-8xl text-yellow-400">Coding Adventure</h2>
        <h2 className="mt-5 text-3xl font-sans">
          Beginner-friendly coding courses and projects
        </h2>
        <Button className="font-sans text-3xl p-6 mt-7" variant={"pixel"}>
          GET STARTED
        </Button>
      </div>
    </div>
  );
}
