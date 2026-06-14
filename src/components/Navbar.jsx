
import PersonIcon from "@mui/icons-material/Person";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import { AppBar, Box, IconButton,  InputBase,  Toolbar, Typography } from '@mui/material'

const Navbar = () => {
  return (
    <div>
        <AppBar position='static' color='inherit'>
            <Toolbar sx={{
                display:'flex',
                justifyContent:'space-between'
            }}>
                  {/* LEFT SIDE */}
                <Typography
                variant="h5"
                sx={{
                color: "black",
                fontWeight: "bold",
                }}>

                  Material UI


            </Typography>

             {/* RIGHT SIDE */}
            <Box
            sx={{
                display:'flex',
                alignItems:"center",
                gap:1,
            }}>
                <Box
                sx={{
                   display:"flex",
                   alignItems:"center",
                   backgroundColor: "#f1f1f1",
                   padding: "5px 10px",
                   borderRadius: 2,
                }}>
                  <SearchIcon/>
                  <InputBase placeholder="Search...."/>
                </Box>
               <IconButton>
                 <PersonIcon/>
               </IconButton>
               <IconButton>
                 <MenuIcon />
               </IconButton>
            </Box>
              
          </Toolbar>
            
        

        </AppBar>
      
      
    </div>
  )
}

export default Navbar
