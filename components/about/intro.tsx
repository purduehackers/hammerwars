const Intro = () => {
  return (
    <div className="px-4 mb-10">
      <h2 className="text-2xl font-medium text-center sm:text-3xl lg:text-4xl">
        What is Hammerwars?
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
            Our purpose is to help jumpstart students&apos; critical thinking
            skills by solving coding interview problems in a competitive format,
            which is essential to obtaining future internship and job
            opportunities.
          </p>
          <br />
          <p>
            All undergraduate Purdue students are invited to participate. There
            will be free swag, food, as well as $1,800 in prizes!
          </p>
          <br />
          <p>
            The first 100 people to register for Hammer Wars will get a free
            t-shirt!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Intro;
