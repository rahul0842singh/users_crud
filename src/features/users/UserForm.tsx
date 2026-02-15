import { Grid, TextField } from "@mui/material";
import {
  Controller,
  type Control,
  type FieldErrors,
  type FieldError,
} from "react-hook-form";
import type { UserCreateInput, UserField } from "./types";

type Props = {
  fields: UserField[];
  control: Control<UserCreateInput>;
  errors: FieldErrors<UserCreateInput>;
  disabled?: boolean;
};

export default function UserForm({ fields, control, errors, disabled }: Props) {
  return (
    <Grid
      container
      spacing={{ xs: 1.5, sm: 2 }}
      sx={{ mt: 0, "& .MuiTextField-root": { mb: 0 } }}
    >
      {fields.map((f) => {
        const err = (errors as any)?.[f.name] as FieldError | undefined;
        const helper = err?.message ? String(err.message) : f.helperText;

        return (
          <Grid item xs={12} sm={6} key={f.name}>
            <Controller
              name={f.name}
              control={control}
              defaultValue={"" as any}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={f.label}
                  type={f.type}
                  required={Boolean(f.required)}
                  disabled={disabled}
                  fullWidth
                  error={Boolean(err)}
                  helperText={helper}
                  inputProps={{
                    minLength: f.minLength,
                    maxLength: f.maxLength,
                  }}
                  InputLabelProps={{ sx: { fontWeight: 800 } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: disabled
                        ? "rgba(0,0,0,0.02)"
                        : "rgba(255, 152, 0, 0.04)",
                      transition: "all 160ms ease",
                      "& fieldset": { borderColor: "rgba(0,0,0,0.14)" },
                      "&:hover fieldset": {
                        borderColor: "rgba(255,152,0,0.55)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "rgba(255,152,0,0.9)",
                        boxShadow: "0 0 0 4px rgba(255,152,0,0.15)",
                      },
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "rgba(255,152,0,0.95)",
                    },
                    "& .MuiFormHelperText-root": {
                      marginLeft: 0.25,
                      fontSize: "0.78rem",
                      opacity: Boolean(err) ? 1 : 0.8,
                    },
                  }}
                />
              )}
            />
          </Grid>
        );
      })}
    </Grid>
  );
}
