"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useAuth } from "@/app/store/auth-context";

const Register = () => {
  const router = useRouter();
  const { register: registerUser } = useAuth();

  interface FormInput {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormInput>();

  const password = watch("password");

  const onSubmit = (data: FormInput) => {
    const user = {
      name: data.name,
      email: data.email,
      password: data.password,
    };
    registerUser(user);
    router.push("/login");
  };

  return (
    <div className="flex justify-center">
      <form
        action=""
        className="mb-28"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <h1 className="text-2xl pb-4">Register</h1>

        <div className="flex flex-col mb-4">
          <label htmlFor="name" className="pb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="outline-0 pl-2 ring-1 ring-gray-300 mb-0.5 rounded-md h-8"
            {...register("name", {
              required: "Name is required!",
            })}
          />
          {errors.name && (
            <p className="text-red-500">{errors.name?.message}</p>
          )}
        </div>

        <div className="flex flex-col mb-4">
          <label htmlFor="email" className="pb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="outline-0 pl-2 ring-1 ring-gray-300 mb-0.5 rounded-md h-8"
            {...register("email", {
              required: "Email is required!",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                message: "Email is not valid",
              },
            })}
          />
          {errors.email && (
            <p className="text-red-500">{errors.email?.message}</p>
          )}
        </div>

        <div className="flex flex-col mb-4">
          <label htmlFor="password" className="pb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            className="outline-0 pl-2 ring-1 ring-gray-300 mb-0.5 rounded-md h-8"
            {...register("password", {
              required: "Password is required!",
              minLength: {
                value: 5,
                message: "Password should at least 5 chars long",
              },
            })}
          />
          {errors.password && (
            <p className="text-red-500">{errors.password?.message}</p>
          )}
        </div>

        <div className="flex flex-col mb-4">
          <label htmlFor="confirmPassword" className="pb-2">
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            className="outline-0 pl-2 ring-1 ring-gray-300 mb-0.5 rounded-md h-8"
            {...register("confirmPassword", {
              required: "Confirm password is required!",
              validate: (value) =>
                value === password || "Passwords do not match",
            })}
          />
          {errors.confirmPassword && (
            <p className="text-red-500">{errors.confirmPassword?.message}</p>
          )}
        </div>

        <div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-2 py-1 cursor-pointer mb-4">
            Register
          </button>
        </div>

        <div>
          Already have an account? &nbsp;
          <Link href="/login" className="hover:text-blue-500">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
