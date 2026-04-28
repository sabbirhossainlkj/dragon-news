import Link from "next/link";
import React from "react";

const LoginPage = () => {
  return (
    <div className="rounded-2xl shadow-2xl border border-gray-400 w-4/12 mx-auto mt-7 p-6 py-10">
      <h2 className="text-2xl font-bold text-center">login your account</h2>
      <form className="space-y-3">
        <fieldset className="fieldset">
          <legend className="fieldset-legend text-lg">Email Address</legend>
          <input
            type="text"
            className="input w-full"
            placeholder="Enter Your Email Address"
          />
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend text-lg">Password</legend>
          <input
            type="text"
            className="input w-full"
            placeholder="Enter Your Password"
          />
        </fieldset>
        <button className="btn w-full bg-taupe-600 text-white font-bold">
          Login
        </button>
      </form>
      <p className="text-center pt-3">
        Dont’t Have An Account ? <Link className="text-xl text-red-500 font-bold" href={'/register'}>Register</Link>{" "}
      </p>
    </div>
  );
};

export default LoginPage;
