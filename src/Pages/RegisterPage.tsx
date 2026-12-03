
import { Formik, Form, type FormikHelpers } from "formik";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  LayoutDashboard,
  LockKeyhole,
  Sparkles,
  UserPlus,
} from "lucide-react";
import Swal from "sweetalert2";
import type { InputInterFace } from "../Types/InputType";
import type { registerInterface } from "../Types/RegisterInputs";

import Input from "../Components/Input";
import { RegistervalidationSchema } from "../schemas/RegisterSchema";

function RegisterPage() {

const navigation = useNavigate()

  const registerInputsValues: InputInterFace[] = [
    {
      id: "fullNameInput",
      htmlFor: "fullNameInput",
      label: "Full Name",
      name: "fullName",
      type: "text",
      placeholder: "Enter your Full Name",
    },
    {
      id: "emailInputRegister",
      htmlFor: "emailInputRegister",
      label: "Email Address",
      name: "email",
      type: "email",
      placeholder: "Enter your Email",
    },
    {
      id: "passwordInputRegister",
      htmlFor: "passwordInputRegister",
      label: "Password",
      name: "password",
      type: "password",
      placeholder: "Enter your password",
    },
    {
      id: "confirmPasswordInput",
      htmlFor: "confirmPasswordInput",
      label: "Confirm Password",
      name: "confirmPassword",
      type: "password",
      placeholder: "Confirm your password",
    },
  ];

  const initialValues: registerInterface = {
    email: "",
    fullName: "",
    confirmPassword: "",
    password: "",
  };

  const handleSubmit = async (values: registerInterface , {resetForm}:FormikHelpers<registerInterface>) => {
    console.log(values);

    await Swal.fire({
      title: "Account Created!",
      text: "Your registration has been submitted successfully.",
      icon: "success",
      confirmButtonText: "Continue",
      confirmButtonColor: "#10b981",
      background: "#171e1b",
      color: "#f1f5f9",
    });

    resetForm()

    navigation('/')

  };



  return (
    <main className="register-page flex h-dvh w-full overflow-hidden bg-[#0b100e] text-white">
      <div className="grid h-full w-full grid-cols-1 lg:grid-cols-2">

        {/* Left Section */}
        <section className="relative hidden h-full flex-col justify-between overflow-hidden bg-[#0b100e] p-8 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards] lg:flex xl:p-12 ">

          <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-[#07110c] shadow-lg shadow-emerald-500/20 transition duration-300 hover:rotate-6 hover:scale-110 hover:shadow-emerald-500/40">
                <CheckCircle2 size={25} />
              </div>

              <span className="text-2xl font-bold tracking-tight transition-colors duration-300 hover:text-emerald-400">
                TaskFlow
              </span>
            </div>

            {/* Heading */}
            <div className="mt-14 max-w-lg xl:mt-10">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-400 transition duration-300 hover:border-emerald-500/50 hover:bg-emerald-500/15">
                <Sparkles size={14} className="animate-pulse" />
                Start your productivity journey
              </span>

              <h1 className="text-4xl leading-tight font-bold xl:text-5xl">
                Build better habits.
                <span className="mt-2 block text-emerald-400">
                  Achieve bigger goals.
                </span>
              </h1>

              <p className="mt-5 max-w-md text-sm leading-7 text-gray-400 xl:text-base">
                Create your TaskFlow account and take control of your
                projects, tasks, and daily productivity.
              </p>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative z-10 mt-6 rounded-2xl border border-white/10 bg-[#151e19]/80 p-5 shadow-2xl backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-emerald-500/30 hover:shadow-emerald-950/40">

            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition duration-300 hover:rotate-6 hover:scale-110">
                  <LayoutDashboard size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Your Workspace
                  </p>
                  <p className="text-xs text-gray-500">
                    Everything in one place
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                Ready
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/5 bg-white\/\[0\.03\] p-3 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-emerald-500/5">
                <p className="text-xs text-gray-500">Stay Organized</p>
                <p className="mt-2 text-lg font-bold text-white">
                  Your Tasks
                </p>
                <p className="mt-1 text-xs text-emerald-400">
                  Plan your day
                </p>
              </div>

              <div className="rounded-xl border border-white/5 bg-white\/\[0\.03\] p-3 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-emerald-500/5">
                <p className="text-xs text-gray-500">Track Progress</p>
                <p className="mt-2 text-lg font-bold text-white">
                  Your Goals
                </p>
                <p className="mt-1 text-xs text-emerald-400">
                  See your growth
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Your next achievement</span>
                <Sparkles size={15} className="text-emerald-400" />
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/4 origin-left rounded-full bg-emerald-500 animate-[progress_1.5s_ease-out]" />
              </div>
            </div>
          </div>

          <p className="relative z-10 mt-5 text-xs text-gray-500">
            © 2026 TaskFlow. All rights reserved.
          </p>
        </section>

        {/* Right Section */}
        <section className="flex h-full items-center justify-center overflow-y-auto bg-[#0b100e] px-6 py-6 opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards] sm:px-10 mt-4 lg:px-12 xl:px-20">

          <div className="w-full max-w-md">

            {/* Mobile Branding */}
            <div className="mb-3 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-[#07110c]">
                <CheckCircle2 size={23} />
              </div>

              <span className="text-xl font-bold tracking-tight">
                TaskFlow
              </span>
            </div>

            {/* Heading */}
            <div className="mb-6">
              <span className="text-sm font-semibold tracking-wider text-emerald-400">
                GET STARTED
              </span>

              <h2 className="mt-2 text-3xl font-bold tracking-tight transition-colors duration-300 hover:text-emerald-50 sm:text-4xl">
                Create your account
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Join TaskFlow and start organizing your work today.
              </p>
            </div>

            {/* Register Form */}
            <Formik
              initialValues={initialValues}
              onSubmit={handleSubmit}
              validationSchema={RegistervalidationSchema}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-4">

                  {registerInputsValues.map((input) => (
                    <Input {...input} key={input.id} />
                  ))}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-[#07110c] shadow-lg shadow-emerald-500/10 transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <UserPlus size={18} />
                    Create Account
                    <ArrowRight
                      size={18}
                      className="transition duration-300 group-hover:translate-x-1"
                    />
                  </button>

                </Form>
              )}
            </Formik>

            {/* Login Link */}
            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs text-gray-500">
                ALREADY A MEMBER?
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <p className="text-center text-sm text-gray-400">
              Already have an account?{" "}
              <Link
                to="/"
                className="font-semibold text-emerald-400 transition duration-300 hover:text-emerald-300 hover:underline"
              >
                Sign In
              </Link>
            </p>

            {/* Security */}
            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-500 transition-colors duration-300 hover:text-emerald-400">
              <LockKeyhole size={14} />
              Your information is safe and protected.
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}

export default RegisterPage;
