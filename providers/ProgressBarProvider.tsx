"use client";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";

const ProgressBarProvider = () => {
  return (
    <ProgressBar
      height="3px"
      color="#f5b841"
      options={{ showSpinner: false }}
      shallowRouting
    />
  );
};

export default ProgressBarProvider;
