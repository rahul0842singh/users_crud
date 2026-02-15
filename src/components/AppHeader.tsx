import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  Button,
  IconButton,
  Tooltip,
} from "@mui/material";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import AddIcon from "@mui/icons-material/Add";

type AppHeaderProps = {
  onAddClick?: () => void;
};

export default function AppHeader({ onAddClick }: AppHeaderProps) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        backdropFilter: "blur(10px)",
        background:
          "linear-gradient(90deg, rgba(22,16,12,0.82) 0%, rgba(36,20,12,0.82) 55%, rgba(22,16,12,0.82) 100%)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <Container maxWidth="lg" disableGutters>
        <Toolbar
          sx={{
            px: { xs: 2, sm: 2.5 },
            minHeight: { xs: 56, sm: 64 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          {/* Left: Brand */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
                background:
                  "linear-gradient(135deg, rgba(255,152,0,1) 0%, rgba(255,87,34,1) 100%)",
                boxShadow: "0 10px 26px rgba(255, 152, 0, 0.20)",
                flex: "0 0 auto",
              }}
              aria-hidden
            >
              <PeopleAltOutlinedIcon sx={{ color: "#121212" }} />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  letterSpacing: 0.2,
                  lineHeight: 1.1,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  fontSize: { xs: "1.02rem", sm: "1.12rem" },
                  color: "#fff",
                }}
              >
                Users Manager
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  display: { xs: "none", sm: "block" },
                  opacity: 0.8,
                  mt: 0.25,
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                Create, update, and manage user records
              </Typography>
            </Box>
          </Box>

          {/* Right: CTA */}
          {onAddClick ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {/* Desktop button */}
              <Button
                onClick={onAddClick}
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  display: { xs: "none", sm: "inline-flex" },
                  textTransform: "none",
                  fontWeight: 800,
                  borderRadius: 2,
                  px: 2,
                  color: "#121212",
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
                Add user
              </Button>

              {/* Mobile icon button */}
              <Tooltip title="Add user">
                <IconButton
                  onClick={onAddClick}
                  sx={{
                    display: { xs: "inline-flex", sm: "none" },
                    borderRadius: 2,
                    border: "1px solid rgba(255, 152, 0, 0.35)",
                    backgroundColor: "rgba(255, 152, 0, 0.12)",
                    color: "#FFB74D",
                    "&:hover": {
                      backgroundColor: "rgba(255, 152, 0, 0.18)",
                    },
                  }}
                  aria-label="Add user"
                >
                  <AddIcon />
                </IconButton>
              </Tooltip>
            </Box>
          ) : null}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
