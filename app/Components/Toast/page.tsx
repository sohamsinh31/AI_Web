import * as React from "react"; 
import Button from "@mui/material/Button"; 
import IconButton from "@mui/material/IconButton"; 
import CloseIcon from "@mui/icons-material/Close"; 
import { SnackbarContent, Stack } from "@mui/material"; 

function App() { 
	const action = ( 
		<React.Fragment> 
			<Button color="inherit" size="small"> 
				Got It 
			</Button> 
			<IconButton size="small"
				aria-label="close" color="inherit"> 
				<CloseIcon fontSize="small" /> 
			</IconButton> 
		</React.Fragment> 
	); 

	return ( 
		<div className="App"> 
			<div 
				className="head"
				style={{ 
					width: "fit-content", 
					margin: "auto", 
				}} 
			> 
				<h1 
					style={{ 
						color: "green", 
					}} 
				> 
					GeeksforGeeks 
				</h1> 
				<strong>React MUI SnackbarContent API</strong> 
			</div> 
			<br /> 
			<div 
				style={{ 
					width: "fit-content", 
					margin: "auto", 
				}} 
			> 
				<Stack spacing={2} sx={{ maxWidth: 600 }}> 
					<SnackbarContent 
						message="DSA, Web Development, etc."
						action={action} 
						sx={{ 
							backgroundColor: "green", 
							color: "white", 
							fontSize: "1rem", 
							fontWeight: "bold", 
						}} 
					/> 
					<SnackbarContent 
						message={"Welcome to GeeksforGeeks"} 
						sx={{ 
							backgroundColor: "lightcoral", 
							color: "white", 
							fontSize: "1rem", 
							fontWeight: "bold", 
						}} 
					/> 
					<SnackbarContent 
						message="A computer science portal for geeks."
						action={action} 
						sx={{ 
							backgroundColor: "lightcyan", 
							color: "black", 
							fontSize: "1rem", 
							fontWeight: "bold", 
						}} 
					/> 
				</Stack> 
			</div> 
		</div> 
	); 
} 

export default App;
