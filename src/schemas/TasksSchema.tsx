import * as Yup from "yup";

export const TasksSchema = Yup.object({
  title: Yup.string()
    .min(3, "Title must be at least 3 characters")
    .required("Title is required"),

  description: Yup.string()
    .required("Description is required"),

  status: Yup.string()
    .oneOf(["todo", "in-progress", "done"], "Invalid task status")
    .required("Status is required"),

  priority: Yup.string()
    .oneOf(["low", "medium", "high"], "Invalid priority")
    .required("Priority is required"),

  dueDate: Yup.date()
    .required("Due date is required"),

  assigneeId: Yup.string()
    .required("Please select a team member"),
});