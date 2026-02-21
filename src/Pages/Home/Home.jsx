import React from "react";

function Home() {
  return (
    <div className="min-h-70 w-full">
      <div className="hero-content text-center flex-col justify-center">
        <input
          type="search"
          className="bg-[#303030] text-white"
          placeholder="Search"
        />

        <h1 className="text-4xl">
          <a className="text-[#EF5A3C]">تیکتو</a> ، بزرگترین پلتفرم نوبت دهی
          انلاین
        </h1>
        <p className="text-[#8F8F8F]  max-w-md mt-6 text-xl">
          End-to-end encrypted email, calendar, documents, and files that give
          you the power to communicate freely.
        </p>
        <button className="btn btn-neutral leading-36 text-sm rounded-xl h-10 pt-1 gap-2">
          <svg
            width="11"
            height="9"
            viewBox="0 0 11 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M6.64089 8.54222L10.912 4.27111L6.64089 0L5.80356 0.838222L8.64355 3.67822H0V4.864H8.64355L5.80356 7.704L6.64089 8.54222Z"
              fill="white"
            />
          </svg>
          Started for free
        </button>
      </div>
    </div>
  );
}

export default Home;
