// Dashboard.jsx

import { Box, Container } from "@mui/material";

import Navbar from "./Navbar";
import DataTable from "./DataTable";
import CustomPagination from "./CustomPagination";

const Dashboard = () => {
  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTAINER */}
      <Container maxWidth="lg">

        {/* TABLE */}
        <Box mt={5}>
          <DataTable />
        </Box>

        {/* PAGINATION */}
        <Box mt={4} mb={4}>
          <CustomPagination />
        </Box>

      </Container>
    </>
  );
};

export default Dashboard;