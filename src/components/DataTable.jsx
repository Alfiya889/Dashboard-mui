import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip } from '@mui/material'
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import VisibilityIcon from "@mui/icons-material/Visibility";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";


const DataTable = () => {
  const navigate = useNavigate();
    const rows = [
  {
    id:1,
    name: "John",
    status: "Active",
    date: 42,
  },
  {
    id:2,
    name: "Smith",
    status: "Pending",
    date: 20,
  },
   {
    id:3,
    name: "David",
    status: "Inactive",
    date: 60,
  },
];

const getColor = (status) => {

  switch (status) {

    case "Active":
      return "success";

    case "Pending":
      return "warning";

    case "Inactive":
      return "error";

    default:
      return "default";
  }
};

const handleEdit = (id) => {
  navigate(`/edit/${id}`);
};
  return (
    <TableContainer component={Paper}>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Actions</TableCell>
                </TableRow>

            </TableHead>
            <TableBody>

               {rows.map((row, index) => (
                <TableRow key={index}>
                <TableCell>{row.name}</TableCell>
                <TableCell>
                  <Chip
                    label={row.status}
                    color={getColor(row.status)}
                   />

                </TableCell>
               
                
                <TableCell>{row.date}</TableCell>
                 <TableCell>

                   <Tooltip title="Edit">
                    <IconButton color="primary"
                                onClick={() => handleEdit(row.id)}>

                      <EditIcon  />
                        {/* <EditIcon /> */}
                    </IconButton>
                   </Tooltip>

                  <Tooltip title="Delete">
                     <IconButton color="error">
                         <DeleteIcon />
                     </IconButton>
                  </Tooltip>

                <Tooltip title="View">
                   <IconButton color="success">
                       <VisibilityIcon />
                   </IconButton>
                </Tooltip>

                </TableCell>
                
                 </TableRow>
              ))}
               

            </TableBody>
           
           </Table>

         </TableContainer>
  )
}

export default DataTable
