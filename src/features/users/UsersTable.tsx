import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { Box, IconButton, Tooltip, Stack, Typography } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import type { User, UserField } from "./types";

type Props = {
  fields: UserField[];
  rows: User[];
  loading?: boolean;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
};

export default function UsersTable({ fields, rows, loading, onEdit, onDelete }: Props) {
  const columns: GridColDef<User>[] = [
    ...fields.map((f) => ({
      field: f.name,
      headerName: f.label,
      flex: 1,
      minWidth: 160, // helps with mobile + long text
      sortable: true,
      valueGetter: (_: any, row: User) => {
        const v = row[f.name];
        return typeof v === "string" ? v : v == null ? "" : String(v);
      },
    })),
    {
      field: "__actions__",
      headerName: "Actions",
      width: 130,
      sortable: false,
      filterable: false,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => {
        const user = params.row;

        return (
          <Stack direction="row" spacing={0.5} justifyContent="center">
            <Tooltip title="Edit">
              <IconButton
                size="small"
                onClick={() => onEdit(user)}
                sx={{
                  borderRadius: 2,
                  border: "1px solid rgba(255,152,0,0.25)",
                  backgroundColor: "rgba(255,152,0,0.08)",
                  color: "rgba(255,152,0,0.95)",
                  "&:hover": {
                    backgroundColor: "rgba(255,152,0,0.16)",
                    borderColor: "rgba(255,152,0,0.45)",
                  },
                }}
              >
                <EditOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete">
              <IconButton
                size="small"
                onClick={() => onDelete(user)}
                sx={{
                  borderRadius: 2,
                  border: "1px solid rgba(255,87,34,0.25)",
                  backgroundColor: "rgba(255,87,34,0.08)",
                  color: "rgba(255,87,34,0.95)",
                  "&:hover": {
                    backgroundColor: "rgba(255,87,34,0.16)",
                    borderColor: "rgba(255,87,34,0.45)",
                  },
                }}
              >
                <DeleteOutlineOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      },
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        // Responsive height: smaller on mobile, larger on desktop
        height: { xs: 440, sm: 520, md: 560 },
        backgroundColor: "#fff",
        borderRadius: 3,
        overflow: "hidden",
        // allow horizontal scroll on small screens
        "& .MuiDataGrid-root": {
          border: "none",
        },
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        disableRowSelectionOnClick
        getRowId={(row) => row.id}
        pageSizeOptions={[5, 10, 25]}
        initialState={{
          pagination: { paginationModel: { pageSize: 10, page: 0 } },
        }}
        sx={{
          border: "none",
          // compact on mobile
          "& .MuiDataGrid-cell": {
            py: { xs: 0.8, sm: 1.1 },
            px: { xs: 1, sm: 1.5 },
            outline: "none !important",
          },
          "& .MuiDataGrid-columnHeader": {
            background:
              "linear-gradient(135deg, rgba(255,152,0,0.16) 0%, rgba(255,87,34,0.10) 100%)",
            color: "#1c1c1c",
            fontWeight: 900,
            borderBottom: "1px solid rgba(255,152,0,0.18)",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 900,
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: "rgba(255,152,0,0.06)",
          },
          "& .MuiDataGrid-footerContainer": {
            borderTop: "1px solid rgba(0,0,0,0.06)",
          },
          "& .MuiDataGrid-virtualScroller": {
            // helps readability when table is empty/loading
            backgroundColor: "#fff",
          },
          "& .MuiDataGrid-overlayWrapper": {
            // make empty/loading center nicer
            "& .MuiDataGrid-overlay": {
              flexDirection: "column",
              gap: 6,
            },
          },
        }}
        slots={{
          noRowsOverlay: () => (
            <Stack alignItems="center" justifyContent="center" sx={{ height: "100%", p: 2 }}>
              <Typography sx={{ fontWeight: 900, fontSize: "1.05rem" }}>
                No users yet
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", textAlign: "center", maxWidth: 360 }}>
                Click <b>New User</b> to create your first record.
              </Typography>
            </Stack>
          ),
        }}
      />
    </Box>
  );
}
