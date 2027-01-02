import React from "react";
import { Layout } from "../layout";
import Banner from "../components/Slideshow";
import Carousel from "../components/Carousel";

export default function Home() {
    return <Layout><Banner /><Carousel /></Layout>;
}
