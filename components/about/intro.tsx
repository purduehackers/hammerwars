const Intro = () => {
  return (
    <div className="px-4 mb-10">
      <h2 className="text-2xl font-medium text-center sm:text-3xl lg:text-4xl">
        What was Hammer Wars?
      </h2>
      <div className="flex justify-center mt-4">
        <div className="lg:w-3/5">
          <p>
            Hammer Wars was a competitive programming contest hosted by
            Purdue Hackers and Purdue CPU and sponsored by AWS and Deloitte.
            The 2023 contest took place on Saturday, April 1 at 2 PM.
          </p>
          <br />
          <p>
            We spent the afternoon at WALC. After a Deloitte workshop and an
            introduction to Codeforces, students had 90 minutes to solve
            programming problems on their own. Then we got together for dinner
            and an AWS workshop.
          </p>
          <br />
          <p>
            <a
              className="underline"
              href="https://events.purduehackers.com/events/special/hammerwars-2.0"
            >
              See the 2023 contest photos and event details
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Intro;
