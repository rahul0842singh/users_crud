import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import type { User, UserCreateInput, UserField } from "./types";
import { buildUserZodSchema } from "./userSchema";
import UserForm from "./UserForm";

type Props = {
  open: boolean;
  mode: "create" | "edit";
  fields: UserField[];
  initialUser?: User | null;
  submitting?: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (payload: UserCreateInput) => void;
};

export default function UserUpsertDialog({
  open,
  mode,
  fields,
  initialUser,
  submitting,
  error,
  onClose,
  onSubmit,
}: Props) {
  const schema = useMemo(() => buildUserZodSchema(fields), [fields]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UserCreateInput>({
    resolver: zodResolver(schema),
    defaultValues: {},
    mode: "onBlur",
  });

  useEffect(() => {
    if (!open) return;

    // Build form defaults from field list + initialUser
    const defaults: Record<string, unknown> = {};
    for (const f of fields) {
      const v = initialUser?.[f.name];
      defaults[f.name] = typeof v === "string" ? v : "";
    }
    reset(defaults as UserCreateInput);
  }, [open, fields, initialUser, reset]);

  const title = mode === "create" ? "Create User" : "Edit User";
  const subtitle =
    mode === "create"
      ? "Add a new user record"
      : "Update the selected user details";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          borderRadius: isMobile ? 0 : 3,
          overflow: "hidden",
          border: "1px solid rgba(255,152,0,0.18)",
          boxShadow: "0 18px 55px rgba(0,0,0,0.22)",
        },
      }}
    >
      {/* Title Bar */}
      <DialogTitle
        sx={{
          p: 0,
          background:
            "linear-gradient(135deg, rgba(255,152,0,0.18) 0%, rgba(255,87,34,0.10) 60%, rgba(255,255,255,0) 100%)",
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ px: { xs: 2, sm: 2.5 }, py: { xs: 1.6, sm: 2 } }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontWeight: 900,
                fontSize: { xs: "1.12rem", sm: "1.25rem" },
                lineHeight: 1.1,
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mt: 0.4 }}
            >
              {subtitle}
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            disabled={Boolean(submitting)}
            aria-label="Close"
            sx={{
              borderRadius: 2,
              border: "1px solid rgba(255,152,0,0.22)",
              backgroundColor: "rgba(255,152,0,0.08)",
              "&:hover": { backgroundColor: "rgba(255,152,0,0.14)" },
            }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </Stack>
        <Divider />
      </DialogTitle>

      <DialogContent
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: { xs: 2, sm: 2.5 },
        }}
      >
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            mb: 1.5,
            mt:2
          }}
        >
          Fields and validation are generated from a config, so adding new fields
          is minimal effort.
        </Typography>

        {error ? (
          <Alert
            severity="error"
            sx={{
              mb: 2,
              borderRadius: 2,
              border: "1px solid rgba(211,47,47,0.25)",
            }}
          >
            {error}
          </Alert>
        ) : null}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <UserForm
            fields={fields}
            control={control}
            errors={errors}
            disabled={Boolean(submitting)}
          />
          {/* Hidden submit so Enter key works */}
          <button type="submit" style={{ display: "none" }} />
        </Box>
      </DialogContent>

      {/* Actions */}
      <DialogActions
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: { xs: 1.5, sm: 2 },
          gap: 1,
          borderTop: "1px solid rgba(0,0,0,0.06)",
          position: isMobile ? "sticky" : "static",
          bottom: 0,
          backgroundColor: "#fff",
        }}
      >
        <Button
          onClick={onClose}
          disabled={Boolean(submitting)}
          variant="outlined"
          sx={{
            textTransform: "none",
            fontWeight: 800,
            borderRadius: 2,
            borderColor: "rgba(255,152,0,0.45)",
            color: "rgba(255,152,0,0.95)",
            "&:hover": {
              borderColor: "rgba(255,152,0,0.75)",
              backgroundColor: "rgba(255,152,0,0.06)",
            },
            minWidth: 110,
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit(onSubmit)}
          disabled={Boolean(submitting)}
          startIcon={submitting ? <CircularProgress size={18} /> : undefined}
          sx={{
            textTransform: "none",
            fontWeight: 900,
            borderRadius: 2,
            color: "#121212",
            minWidth: 140,
            background:
              "linear-gradient(135deg, rgba(255,152,0,1) 0%, rgba(255,87,34,1) 100%)",
            boxShadow: "0 12px 30px rgba(255, 152, 0, 0.22)",
            "&:hover": {
              background:
                "linear-gradient(135deg, rgba(255,167,38,1) 0%, rgba(255,112,67,1) 100%)",
              boxShadow: "0 14px 34px rgba(255, 152, 0, 0.28)",
            },
          }}
        >
          {mode === "create" ? "Create" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
