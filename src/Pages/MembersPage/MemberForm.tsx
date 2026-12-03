
import {
  Formik,
  Form,
  Field,
  ErrorMessage,
  type FormikHelpers,
} from "formik";

import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, UserPlus, User, Mail, ShieldCheck } from "lucide-react";
import Swal from "sweetalert2";

import type { MemberInterFace } from "../../Types/MockData/MemberType";
import { validationSchemaMember } from "../../schemas/MemberSchema";
import useMembers from "../../Hooks/UseMember";

function MemberForm() {
  const { addMember , members , updateMember } = useMembers();
const navigate = useNavigate()
const { id } = useParams()

const currentMember = members.find((member) => member.id === id);

 const initialValues: Omit<MemberInterFace, "id"> = {
  name: currentMember?.name || "",
  email: currentMember?.email || "",
  role: currentMember?.role || "",
};

  const handleSubmit = async (
    values: Omit<MemberInterFace, "id">,
    { resetForm }: FormikHelpers<Omit<MemberInterFace, "id">>
  ) => {
    if (id) {
  updateMember(id, values);
} else {
  addMember(values);
}

    await Swal.fire({
      icon: "success",
      title: "Member Added!",
      text: `${values.name} has been added successfully.`,
      background: "#151e19",
      color: "#ffffff",
      confirmButtonColor: "#10b981",
    });

    resetForm();
    navigate(-1)
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 lg:py-10">

      {/* Header */}
      <header className="mb-8 flex animate-[slideUp_0.6s_ease-out] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <p className="mb-1 text-sm font-medium text-emerald-400">
            Workspace / Members
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Add New Member
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Add a new member to your team and assign their role.
          </p>
        </div>

        <Link
          to="/members"
          className="group inline-flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
        >
          <ArrowLeft
            size={17}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to Members
        </Link>

      </header>

      {/* Form */}
      <section className="animate-[slideUp_0.7s_ease-out] rounded-2xl border border-white/5 bg-[#151e19] p-5 sm:p-8">

        <div className="mb-7 border-b border-white/5 pb-5">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            <UserPlus size={23} />
          </div>

          <h2 className="text-lg font-semibold text-white">
            Member Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Enter the basic information of your new team member.
          </p>
        </div>

        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          enableReinitialize
          validationSchema={validationSchemaMember}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-6">

              {/* Name */}
              <div>
                <label
                  htmlFor="NameInput"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300"
                >
                  <User size={16} className="text-emerald-400" />
                  Full Name
                </label>

                <Field
                  id="NameInput"
                  name="name"
                  type="text"
                  placeholder="Enter member name..."
                  className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
                />

                <ErrorMessage
                  name="name"
                  component="p"
                  className="mt-2 text-xs font-medium text-red-400"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="EmailInput"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300"
                >
                  <Mail size={16} className="text-emerald-400" />
                  Email Address
                </label>

                <Field
                  id="EmailInput"
                  name="email"
                  type="email"
                  placeholder="example@email.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
                />

                <ErrorMessage
                  name="email"
                  component="p"
                  className="mt-2 text-xs font-medium text-red-400"
                />
              </div>

              {/* Role */}
              <div>
                <label
                  htmlFor="RoleInput"
                  className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-300"
                >
                  <ShieldCheck size={16} className="text-emerald-400" />
                  Role
                </label>

                <Field
                  as="select"
                  id="RoleInput"
                  name="role"
                  className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-white outline-none transition-all duration-300 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
                >
                  <option value="" className="bg-[#151e19]">
                    Select member role
                  </option>

                  <option value="admin" className="bg-[#151e19]">
                    Admin
                  </option>

                  <option value="member" className="bg-[#151e19]">
                    Member
                  </option>

                  <option value="designer" className="bg-[#151e19]">
                    Designer
                  </option>

                  <option value="developer" className="bg-[#151e19]">
                    Developer
                  </option>

                  <option value="manager" className="bg-[#151e19]">
                    Manager
                  </option>
                </Field>

                <ErrorMessage
                  name="role"
                  component="p"
                  className="mt-2 text-xs font-medium text-red-400"
                />
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-white/5 pt-6 sm:flex-row sm:justify-end">

                <Link
                  to="/members"
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-white/20 hover:bg-white/10"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#07110c] shadow-lg shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <UserPlus size={17} />

                  {isSubmitting ? "Adding Member..." : "Add Member"}
                </button>

              </div>

            </Form>
          )}
        </Formik>

      </section>
    </div>
  );
}

export default MemberForm;
