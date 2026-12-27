import Head from "next/head";
import { useState, useEffect, useMemo } from "react";

import HeaderV4 from "components/header/header-v4";
import AboutV3 from "components/about/about-v3";
import Footer from "components/footer/footer";

import {
  DraggableContext,
  DraggableInterface,
} from "context/draggable-context";
import SponsorsV2 from "components/sponsors/sponsors-v2";
import Schedule from "components/schedule/schedule";
import NewHammerWars from "components/header/new-hammerwars";

const title = "Hammer Wars 2023 | Purdue Hackers and Purdue CPU";
const description =
  "Explore the April 1, 2023 competitive programming contest at Purdue, hosted by Purdue Hackers and Purdue CPU. See the schedule, workshops and event photos.";
const canonical = "https://hammerwars.purduehackers.com/";

export default function Home() {
  // Disable draggable feature on small screen
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });
  const [draggable, setDraggable] = useState<boolean>(false);

  const value = useMemo<DraggableInterface>(
    () => ({ draggable, setDraggable }),
    [draggable]
  );

  const resizeHandler = () => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    if (windowSize.width > 640) {
      setDraggable(true);
    } else {
      setDraggable(false);
    }
  };

  useEffect((): any => {
    if (window.innerWidth > 640) {
      setDraggable(true);
    } else {
      setDraggable(false);
    }
  }, []);

  useEffect((): any => {
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  });

  return (
    <DraggableContext.Provider value={value}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={canonical + "about/poster.png"} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <main>
        <NewHammerWars />
        <HeaderV4 />
        <Schedule />
        <AboutV3 />
        <SponsorsV2 />
      </main>
      <Footer />
    </DraggableContext.Provider>
  );
}
