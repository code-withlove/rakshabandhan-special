import React from "react";
import { Box } from "@mui/material";

export default function PaperCard({ children, sx, ...props }) {
  return (
    <Box
      {...props}
      sx={{
        position: "relative",
        background: "rgba(250,247,240,.82)",
        border: "1px solid rgba(63,43,34,.14)",
        boxShadow: "0 18px 45px rgba(63,43,34,.08)",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}