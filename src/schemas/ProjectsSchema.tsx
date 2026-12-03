import * as Yup from "yup";

export const ProjectsSchema = Yup.object({
  title: Yup.string()
    .min(3, "Title must be at least 3 characters")
    .required("Project title is required"),

  description: Yup.string()
    .required("Project description is required"),

  status: Yup.string()
    .oneOf(["active", "completed", "on-hold"], "Invalid project status")
    .required("Project status is required"),

  startDate: Yup.date()
    .required("Start date is required"),

  endDate: Yup.date()
    .min(Yup.ref("startDate"), "End date must be after or equal to start date")
    .required("End date is required"),

  priority: Yup.string()
    .oneOf(["low", "medium", "high"], "Invalid project priority")
    .required("Project priority is required"),
});