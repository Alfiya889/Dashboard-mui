// CustomPagination.jsx

import {
  Box,
  Button,
  Pagination,
  Typography,
} from "@mui/material";

const CustomPagination = () => {
  return (
    <Box
      sx={{
        backgroundColor: "white",
        padding: 4,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >

      {/* TOP DOTS */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mb: 3,
        }}
      >
        <Pagination
          count={5}
          hidePrevButton
          hideNextButton
          color="primary"
        />
      </Box>

      {/* BOTTOM CONTROLS */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
        }}
      >

        {/* PREVIOUS BUTTON */}
        <Button>
          Previous
        </Button>

        {/* NEXT BUTTON */}
        <Button variant="outlined">
          Next
        </Button>

        {/* PAGE NUMBER */}
        <Button variant="outlined">
          1
        </Button>

        {/* PAGE TEXT */}
        <Typography>
          Page
        </Typography>

      </Box>

    </Box>
  );
};

export default CustomPagination;