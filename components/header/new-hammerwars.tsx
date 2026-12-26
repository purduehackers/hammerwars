import SectionWindow from "components/section-window";
import Image from "next/image";

const NewHammerWars = () => {
  const content = (
    <div className="flex flex-col items-center justify-center h-full p-4 font-mono">
      <div className="flex flex-col-reverse items-center justify-center sm:flex-row w-full md:px-5">
        <div className="relative w-full h-32 sm:h-48 lg:h-64 xl:h-80">
          <Image src={"/banner-md.svg"} alt="HammerWars 3 Logo" fill />
        </div>
      </div>

      <div className="p-4 text-lg text-center sm:text-xl lg:text-2xl">
        <h1 className="mt-6 mb-2 text-2xl font-bold text-left sm:text-3xl">
          Hammer Wars 2023 archive
        </h1>
        <p className="mb-8 text-xl">A competitive programming contest from Purdue Hackers and Purdue CPU.</p>
        <a
          className="px-4 py-2 underline text-black font-bold text-3xl rounded
          cursor-pointer bg-amber-400 hover:bg-amber-200 transition duration-100
          border-[3px] border-black"
          href="https://hammerwars.win"
          target="_blank"
          rel="noreferrer"
        >
          HammerWars 2025
        </a>
      </div>
      <p className="mt-5 md:px-9">
        <i>
          Looking for the next contest? Check{" "}
          <a href="https://purduecpu.com/" className="underline">Purdue CPU</a>.
          For workshops and Hack Nights, see{" "}
          <a href="https://events.purduehackers.com/" className="underline">
            Purdue Hackers Events
          </a>.
        </i>
      </p>
    </div>
  );

  return <SectionWindow content={content} title="update.html" />;
};

export default NewHammerWars;
