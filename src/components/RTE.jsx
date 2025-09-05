import React from "react";
import { Editor } from "@tinymce/tinymce-react";
import { Controller } from "react-hook-form";

export default function RTE({ name, control, label, defaultValue = "" }) {
  // detect dark mode
  const isDark = document.documentElement.classList.contains("dark");

  return (
    <div className="w-full">
      {label && (
        <label className="inline-block mb-1 pl-1 text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}

      <Controller
        name={name || "content"}
        control={control}
        defaultValue={defaultValue}
        render={({ field: { onChange, value } }) => (
          <Editor
            apiKey="fyhi0h45js9b3c3emou0nbcit1zq7x0yzpz6qlol0ir1mtl1" // 🔑 replace with your API key
            key={isDark ? "dark" : "light"} // 🔄 re-render on theme change
            value={value} // ✅ controlled value
            init={{
              height: 500,
              menubar: true,
              skin: isDark ? "oxide-dark" : "oxide", // ✅ dark mode support
              content_css: isDark ? "dark" : "default",
              plugins: [
                "advlist",
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "help",
                "wordcount",
              ],
              toolbar:
                "undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | " +
                "bullist numlist outdent indent | image link media | " +
                "removeformat | preview code fullscreen | help",
              content_style:
                "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
            }}
            onEditorChange={onChange}
          />
        )}
      />
    </div>
  );
}
