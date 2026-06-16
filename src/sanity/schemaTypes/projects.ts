import { defineField, defineType } from "sanity";

export default defineType({
  name: "projects",
  type: "document",
  title: "Projects",

  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      validation: (rule) => rule.required().min(5).max(100),
    }),

    defineField({
      name: "description",
      type: "text",
      title: "Description",
      validation: (rule) => rule.required().min(5).max(1000),
    }),

    defineField({
      name: "images",
      type: "array",
      title: "Images",
      of: [{ type: "image" }],
    }),

    defineField({
      name: "tags",
      type: "array",
      title: "Tags",
      of: [{ type: "string" }],
    }),

    defineField({
      name: "demoLink",
      type: "url",
      title: "Demo Link",
      validation: (rule) =>
        rule.uri({
          allowRelative: false,
          scheme: ["http", "https"],
        }),
    }),

    defineField({
      name: "githubRepo",
      type: "url",
      title: "Github Repository Link",
      validation: (rule) =>
        rule.uri({
          allowRelative: false,
          scheme: ["http", "https"],
        }),
    }),
  ],
});
