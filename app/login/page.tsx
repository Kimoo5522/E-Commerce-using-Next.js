"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useAuth } from "@/app/store/auth-context";

const Login = () => {
  const router = useRouter();
  const { login } = useAuth();

  interface FormInput {
    email: string;
    password: string;
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<FormInput>();

  const onSubmit = (data: FormInput) => {
    const success = login(data.email, data.password);
    if (success) {
      router.push("/");
    } else {
      setError("email", { message: "Invalid email or password" });
      setError("password", { message: "Invalid email or password" });
    }
  };

  return (
    <div className="flex justify-center">
      <form
        action=""
        className="mb-28"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <h1 className="text-2xl pb-4">Login</h1>

        <div className="flex flex-col mb-4">
          <label htmlFor="email" className="pb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="outline-0 pl-2 ring-1 ring-gray-300 mb-0.5 rounded-md h-8"
            autoFocus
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

        <div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-2 py-1 cursor-pointer mb-4">
            Login
          </button>
        </div>

        <div>
          Don&apos;t have an account? &nbsp;
          <Link href="/register" className="hover:text-blue-500">
            Register
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
