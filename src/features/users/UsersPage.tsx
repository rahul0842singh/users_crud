import { Alert, Box, Button, Snackbar, Stack, Typography } from "@mui/material";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { User, UserCreateInput } from "./types";
import { USER_FIELDS } from "./userSchema";
import UsersTable from "./UsersTable";
import UserUpsertDialog from "./UserUpsertDialog";
import ConfirmDialog from "./ConfirmDialog";
import { closedToast, type Toast } from "./toast";
import { createUser, deleteUser, listUsers, updateUser } from "./usersApi";

export default function UsersPage() {
  const fields = useMemo(() => USER_FIELDS, []);

  const [rows, setRows] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [toast, setToast] = useState<Toast>(closedToast);

  const [upsertOpen, setUpsertOpen] = useState(false);
  const [upsertMode, setUpsertMode] = useState<"create" | "edit">("create");
  const [upsertUser, setUpsertUser] = useState<User | null>(null);
  const [upsertSubmitting, setUpsertSubmitting] = useState(false);
  const [upsertError, setUpsertError] = useState<string | null>(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteUserState, setDeleteUserState] = useState<User | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const showToast = (severity: Toast["severity"], message: string) => {
    setToast({ open: true, severity, message });
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listUsers();
      setRows(data);
    } catch (e: any) {
      showToast("error", e?.message ?? "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const openCreate = () => {
    setUpsertMode("create");
    setUpsertUser(null);
    setUpsertError(null);
    setUpsertOpen(true);
  };

  const openEdit = (user: User) => {
    setUpsertMode("edit");
    setUpsertUser(user);
    setUpsertError(null);
    setUpsertOpen(true);
  };

  const closeUpsert = () => {
    if (upsertSubmitting) return;
    setUpsertOpen(false);
  };

  const onSubmitUpsert = async (payload: UserCreateInput) => {
    setUpsertSubmitting(true);
    setUpsertError(null);

    try {
      if (upsertMode === "create") {
        const created = await createUser(payload);
        setRows((prev) => [created, ...prev]);
        showToast("success", "User created");
      } else {
        if (!upsertUser) return;

        // Build a patch object with only changed fields
        const patch: Record<string, unknown> = {};
        for (const f of fields) {
          const key = f.name;
          const before = upsertUser[key];
          const after = payload[key as keyof UserCreateInput];
          if (typeof after === "string" && after !== (typeof before === "string" ? before : "")) {
            patch[key] = after;
          }
        }

        const updated = await updateUser(upsertUser.id, patch);
        setRows((prev) => prev.map((r) => (r.id === upsertUser.id ? updated : r)));
        showToast("success", "User updated");
      }

      setUpsertOpen(false);
    } catch (e: any) {
      const msg = e?.response?.data ? JSON.stringify(e.response.data) : e?.message;
      setUpsertError(msg ?? "Failed to save user");
    } finally {
      setUpsertSubmitting(false);
    }
  };

  const openDelete = (user: User) => {
    setDeleteUserState(user);
    setDeleteOpen(true);
  };

  const closeDelete = () => {
    if (deleteBusy) return;
    setDeleteOpen(false);
  };

  const confirmDelete = async () => {
    if (!deleteUserState) return;
    setDeleteBusy(true);
    try {
      await deleteUser(deleteUserState.id);
      setRows((prev) => prev.filter((r) => r.id !== deleteUserState.id));
      showToast("success", "User deleted");
      setDeleteOpen(false);
    } catch (e: any) {
      showToast("error", e?.message ?? "Failed to delete user");
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <Box
      sx={{
        px: { xs: 2, sm: 3 },
        py: { xs: 2, sm: 3 },
        minHeight: "calc(100vh - 64px)",
        background:
          "radial-gradient(1200px 600px at 10% 0%, rgba(255,152,0,0.08) 0%, rgba(255,255,255,0) 60%), radial-gradient(900px 500px at 90% 10%, rgba(255,87,34,0.06) 0%, rgba(255,255,255,0) 55%)",
      }}
    >
      {/* Header / Actions */}
      <Box
        sx={{
          mb: 2.5,
          borderRadius: 3,
          p: { xs: 2, sm: 2.5 },
          border: "1px solid rgba(255, 152, 0, 0.18)",
          background:
            "linear-gradient(135deg, rgba(255,152,0,0.10) 0%, rgba(255,87,34,0.06) 55%, rgba(10,14,23,0.02) 100%)",
          boxShadow: "0 10px 26px rgba(0,0,0,0.06)",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 1.5, sm: 2 }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 900,
                letterSpacing: 0.2,
                lineHeight: 1.15,
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
              }}
            >
              User Management
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mt: 0.5,
                maxWidth: 650,
              }}
            >
              CRUD app with a config-driven form for easy extensibility.
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={1}
            justifyContent={{ xs: "flex-start", sm: "flex-end" }}
            sx={{
              flexWrap: "wrap",
              pt: { xs: 0.5, sm: 0 },
            }}
          >
            {/* Refresh */}
            <Button
              variant="outlined"
              startIcon={<RefreshOutlinedIcon />}
              onClick={load}
              disabled={loading}
              sx={{
                textTransform: "none",
                fontWeight: 800,
                borderRadius: 2,
                borderColor: "rgba(255, 152, 0, 0.45)",
                color: "rgba(255, 152, 0, 0.95)",
                "&:hover": {
                  borderColor: "rgba(255, 152, 0, 0.75)",
                  backgroundColor: "rgba(255, 152, 0, 0.06)",
                },
                px: { xs: 1.2, sm: 2 },
                minWidth: { xs: 42, sm: "auto" },
              }}
            >
              <Box sx={{ display: { xs: "none", sm: "inline" } }}>Refresh</Box>
            </Button>

            {/* New User */}
            <Button
              variant="contained"
              startIcon={<AddOutlinedIcon />}
              onClick={openCreate}
              sx={{
                textTransform: "none",
                fontWeight: 900,
                borderRadius: 2,
                color: "#121212",
                background:
                  "linear-gradient(135deg, rgba(255,152,0,1) 0%, rgba(255,87,34,1) 100%)",
                boxShadow: "0 12px 30px rgba(255, 152, 0, 0.22)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, rgba(255,167,38,1) 0%, rgba(255,112,67,1) 100%)",
                  boxShadow: "0 14px 34px rgba(255, 152, 0, 0.28)",
                },
                px: { xs: 1.2, sm: 2 },
                minWidth: { xs: 42, sm: "auto" },
              }}
            >
              <Box sx={{ display: { xs: "none", sm: "inline" } }}>New User</Box>
            </Button>
          </Stack>
        </Stack>
      </Box>

      {/* Table container */}
      <Box
        sx={{
          borderRadius: 3,
          border: "1px solid rgba(0,0,0,0.06)",
          overflow: "hidden",
          backgroundColor: "#fff",
          boxShadow: "0 10px 26px rgba(0,0,0,0.06)",
        }}
      >
        <UsersTable fields={fields} rows={rows} loading={loading} onEdit={openEdit} onDelete={openDelete} />
      </Box>

      {/* Dialogs */}
      <UserUpsertDialog
        open={upsertOpen}
        mode={upsertMode}
        fields={fields}
        initialUser={upsertUser}
        submitting={upsertSubmitting}
        error={upsertError}
        onClose={closeUpsert}
        onSubmit={onSubmitUpsert}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Delete user?"
        description="This action cannot be undone."
        confirmText={deleteBusy ? "Deleting..." : "Delete"}
        onCancel={closeDelete}
        onConfirm={confirmDelete}
        busy={deleteBusy}
      />

      {/* Toast */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast(closedToast)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={toast.severity} onClose={() => setToast(closedToast)} variant="filled">
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
