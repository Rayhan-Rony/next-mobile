import Image from "next/image";
import Banner from "./components/Banner";
import HighLight from "./components/HighLights";

export default function Home() {
  return (
    <>
      <Banner></Banner>
      <HighLight></HighLight>
    </>
  );
}
