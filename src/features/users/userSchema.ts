import { z } from "zod";
import type { UserField } from "./types";

export const USER_FIELDS: UserField[] = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
    minLength: 2,
    maxLength: 50,
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
    minLength: 2,
    maxLength: 50,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: true,
    // Very permissive phone pattern: allows +, digits, spaces, -, parentheses.
    pattern: /^[+]?[-()\s\d]{7,20}$/,
    helperText: "Example: +91-9876543210",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
  },
];

/**
 * Build a Zod schema from field config.
 * - Required fields: enforce non-empty + validations
 * - Optional fields: allow '' (empty string) OR validate as per rules
 *
 * Note: We avoid .refine()/.preprocess() here to prevent ZodEffects typing issues.
 */
export function buildUserZodSchema(fields: UserField[]) {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const f of fields) {
    // Base schema (string)
    let base = z.string();

    // Required / non-empty
    if (f.required) {
      base = base.min(1, `${f.label} is required`);
    }

    // Length validations
    if (f.minLength) {
      base = base.min(
        f.minLength,
        `${f.label} must be at least ${f.minLength} characters`
      );
    }

    if (f.maxLength) {
      base = base.max(
        f.maxLength,
        `${f.label} must be at most ${f.maxLength} characters`
      );
    }

    // Pattern validation
    if (f.pattern) {
      base = base.regex(f.pattern, `${f.label} format is invalid`);
    }

    // Type-specific validations
    if (f.type === "email") {
      base = base.email("Please enter a valid email");
    }

    if (f.type === "date") {
      // Accept YYYY-MM-DD (HTML date input)
      base = base.regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date");
    }

    // Optional fields: allow empty string without validation
    // (empty string OR a valid value)
    const finalSchema = f.required ? base : z.union([z.literal(""), base]);

    shape[f.name] = finalSchema;
  }

  return z.object(shape);
}
