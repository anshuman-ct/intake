"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";

interface FormData {
  name: string;
  type: "idea" | "brd_prd" | "codebase";
  content: string;
  docType: "BRD" | "PRD" | null;
  file: File | null;
}

interface FormErrors {
  name?: string;
  type?: string;
  content?: string;
  docType?: string;
  file?: string;
}

export default function NewProjectPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    name: "",
    type: "idea",
    content: "",
    docType: null,
    file: null,
  });

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length > 255) {
      newErrors.name = "Name must be 255 characters or less";
    }

    if (!formData.type) {
      newErrors.type = "Type is required";
    }

    if (!formData.file) {
      newErrors.file = "PDF document is required";
    }

    if (formData.type === "brd_prd") {
      if (!formData.docType) {
        newErrors.docType = "Document type is required when type is brd_prd";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    
    if (file) {
      const allowedExtensions = [".pdf"];
      const ext = file.name.toLowerCase().slice(file.name.lastIndexOf("."));
      if (!allowedExtensions.includes(ext)) {
        setErrors({ ...errors, file: "Please upload a PDF file" });
        return;
      }
    }
    
    setFormData({ ...formData, file });
    setErrors({ ...errors, file: undefined, content: undefined });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("type", formData.type);
      
      if (formData.file) {
        formDataToSend.append("file", formData.file);
      } else {
        formDataToSend.append("content", formData.content);
      }
      
      if (formData.type === "brd_prd" && formData.docType) {
        formDataToSend.append("docType", formData.docType);
      }

      const response = await fetch("/api/projects", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.status === 201) {
        const data = await response.json();
        router.push(`/projects/${data.slug}`);
        return;
      }

      if (response.status === 400) {
        const errorData = await response.json();
        if (errorData.details) {
          const fieldErrors: FormErrors = {};
          errorData.details.forEach((err: { field: string; message: string }) => {
            fieldErrors[err.field as keyof FormErrors] = err.message;
          });
          setErrors(fieldErrors);
        } else {
          setErrors({ content: errorData.error });
        }
        return;
      }

      if (response.status === 409) {
        setErrors({ name: "Project name conflict, try again" });
        return;
      }

      setErrors({ content: "Something went wrong. Please try again." });
    } catch {
      setErrors({ content: "Network error. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 sm:py-12">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6">Create New Project</h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
              Project Name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900 placeholder:text-gray-400"
              disabled={isSubmitting}
              placeholder="Enter project name"
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="text-red-600 text-sm mt-1.5" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-900 mb-2">
              Type <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id="type"
              value={formData.type}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  type: e.target.value as "idea" | "brd_prd" | "codebase",
                  docType: e.target.value === "brd_prd" ? formData.docType : null,
                })
              }
              className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900"
              disabled={isSubmitting}
              aria-describedby={errors.type ? "type-error" : undefined}
            >
              <option value="idea">Idea</option>
              <option value="brd_prd">BRD/PRD</option>
              <option value="codebase">Codebase</option>
            </select>
            {errors.type && (
              <p id="type-error" className="text-red-600 text-sm mt-1.5" role="alert">
                {errors.type}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="file" className="block text-sm font-medium text-gray-900 mb-2">
              Upload PDF Document <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="file"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900"
              disabled={isSubmitting}
              aria-describedby={errors.file ? "file-error" : undefined}
            />
            {errors.file && (
              <p id="file-error" className="text-red-600 text-sm mt-1.5" role="alert">
                {errors.file}
              </p>
            )}
            <p className="text-gray-500 text-xs mt-1">Required: .pdf</p>
          </div>

          {/* Content field removed since PDF is now required */}

          {formData.type === "brd_prd" && (
            <div>
              <label htmlFor="docType" className="block text-sm font-medium text-gray-900 mb-2">
                Document Type <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <select
                id="docType"
                value={formData.docType || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    docType: (e.target.value as "BRD" | "PRD") || null,
                  })
                }
                className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900"
                disabled={isSubmitting}
                aria-describedby={errors.docType ? "docType-error" : undefined}
              >
                <option value="">Select type</option>
                <option value="BRD">BRD</option>
                <option value="PRD">PRD</option>
              </select>
              {errors.docType && (
                <p id="docType-error" className="text-red-600 text-sm mt-1.5" role="alert">
                  {errors.docType}
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            {isSubmitting ? "Creating..." : "Create Project"}
          </button>
        </form>
      </div>
    </main>
  );
}