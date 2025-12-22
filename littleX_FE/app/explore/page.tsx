import ExplorePage from "@/modules/explore/pages/ExplorePage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore | Little X",
  description: "Discover trending topics and explore new content on Little X.",
};

const Explore = () => {
  return <ExplorePage />;
};

export default Explore;