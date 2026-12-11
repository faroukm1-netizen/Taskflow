
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from "formik";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  FolderPlus,
  FileText,
  CalendarDays,
  Flag,
  Layers,
} from "lucide-react";

import type { ProjectInterface } from "../../Types/MockData/ProjectType";
import { ProjectsSchema } from "../../schemas/ProjectsSchema";
import UseProjects from "./../../Hooks/UseProjects";

function ProjectForm() {

  const { addProject } = UseProjects();
const navigate = useNavigate()

  const initialValues: Omit<ProjectInterface, "id" | "createdAt"> = {
    title: "",
    description: "",
    status: "active",
    startDate: "",
    endDate: "",
    priority: "high",
    memberIds: [],
  };

  const handleSubmit = (
    values: Omit<ProjectInterface, "id" | "createdAt">,
    { resetForm }: FormikHelpers<
      Omit<ProjectInterface, "id" | "createdAt">
    >
  ) => {
   
    addProject(values);
    resetForm();
     navigate('/projects')
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-300";

  return (
    <main className="min-h-screen bg-[#0b100e] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Back Link */}
        <Link
          to="/projects"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors duration-300 hover:text-emerald-400"
        >
          <ArrowLeft
            size={17}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to Projects
        </Link>

        {/* Header */}
        <header className="mb-8 animate-[slideUp_0.6s_ease-out]">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            <FolderPlus size={23} />
          </div>

          <p className="mb-1 text-sm font-medium text-emerald-400">
            Workspace
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Create New Project
          </h1>

          <p className="mt-2 text-sm text-gray-400 sm:text-base">
            Set up your project details and organize your team.
          </p>
        </header>

        {/* Form Card */}
        <div className="rounded-2xl border border-white/5 bg-[#151e19] p-5 shadow-xl shadow-black/10 sm:p-8 animate-[slideUp_0.7s_ease-out]">

          <div className="mb-7 border-b border-white/5 pb-5">
            <h2 className="text-lg font-semibold text-white">
              Project Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Fill in the details below to create your project.
            </p>
          </div>

          <Formik
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={ProjectsSchema}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">

                {/* Project Title */}
                <div>
                  <label className={labelClass}>
                    Project Title
                  </label>

                  <div className="relative">
                    <FolderPlus
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <Field
                      type="text"
                      name="title"
                      placeholder="Enter project title"
                      className={`${inputClass} pl-11`}
                    />
                  </div>

                  <ErrorMessage
                    name="title"
                    component="p"
                    className="mt-2 text-xs text-red-400"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className={labelClass}>
                    Project Description
                  </label>

                  <div className="relative">
                    <FileText
                      size={17}
                      className="absolute left-4 top-4 text-gray-500"
                    />

                    <Field
                      as="textarea"
                      name="description"
                      rows={4}
                      placeholder="Describe your project..."
                      className={`${inputClass} resize-none pl-11`}
                    />
                  </div>

                  <ErrorMessage
                    name="description"
                    component="p"
                    className="mt-2 text-xs text-red-400"
                  />
                </div>

                {/* Status & Priority */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Project Status
                    </label>

                    <div className="relative">
                      <Layers
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <Field
                        as="select"
                        name="status"
                        className={`${inputClass} appearance-none pl-11`}
                      >
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                        <option value="on-hold">On Hold</option>
                      </Field>
                    </div>

                    <ErrorMessage
                      name="status"
                      component="p"
                      className="mt-2 text-xs text-red-400"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Priority
                    </label>

                    <div className="relative">
                      <Flag
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <Field
                        as="select"
                        name="priority"
                        className={`${inputClass} appearance-none pl-11`}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </Field>
                    </div>

                    <ErrorMessage
                      name="priority"
                      component="p"
                      className="mt-2 text-xs text-red-400"
                    />
                  </div>

                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Start Date
                    </label>

                    <div className="relative">
                      <CalendarDays
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <Field
                        type="date"
                        name="startDate"
                        className={`${inputClass} pl-11 \[color-scheme\:dark\] `}
                      />
                    </div>

                    <ErrorMessage
                      name="startDate"
                      component="p"
                      className="mt-2 text-xs text-red-400"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      End Date
                    </label>

                    <div className="relative">
                      <CalendarDays
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <Field
                        type="date"
                        name="endDate"
                        className={`${inputClass} pl-11 \[color-scheme\:dark\] `}
                      />
                    </div>

                    <ErrorMessage
                      name="endDate"
                      component="p"
                      className="mt-2 text-xs text-red-400"
                    />
                  </div>

                </div>

              

                {/* Actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-white/5 pt-6 sm:flex-row sm:justify-end">

                  <Link
                    to="/projects"
                    className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
                  >
                    Cancel
                  </Link>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#07110c] shadow-lg shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <FolderPlus
                      size={17}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                    Create Project
                  </button>

                </div>

              </Form>
            )}
          </Formik>
        </div>
      </div>
    </main>
  );
}

export default ProjectForm;
