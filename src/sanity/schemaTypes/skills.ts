import { defineField, defineType } from "sanity";

export default defineType({
  name: "skills",
  type: "document",
  title: "Skills",
  fields: [
    defineField({
      name: "label",
      type: "string",
      title: "Label",
      validation: (rule) => [rule.required().min(3).max(100)],
    }),
    defineField({
      name: "value",
      type: "number",
      title: "Percentage",
      validation: (rule) =>
        rule
          .required()
          .min(0)
          .max(100)
          .error("Value must be between 0 and 100"),
    }),
    defineField({
      name: "category",
      type: "string",
      title: "Category",
      initialValue: "frontend",
      options: {
        list: [
          { title: "Front End", value: "frontend" },
          { title: "Back End", value: "backend" },
          { title: "Tools", value: "tools" },
        ],
      },
      validation: (rule) => [rule.required()],
    }),
  ],
});
