import React from "react";
import { Box } from "@mui/material";

export default function PaperBackground() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        bgcolor: "background.default",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          opacity: 0.32,
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(63,43,34,.08) 0 0.7px, transparent .8px),
            radial-gradient(circle at 80% 70%, rgba(63,43,34,.06) 0 0.6px, transparent .7px)
          `,
          backgroundSize: "17px 19px, 23px 21px",
          mixBlendMode: "multiply",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          inset: "2.5vw",
          border: "1px solid rgba(63,43,34,.14)",
          clipPath:
            "polygon(0.3% 1%, 99.7% 0.2%, 99.5% 99.1%, 0.2% 99.8%)",
        },
      }}
    />
  );
}