import {
  Box,
  TextField,
  MenuItem,
  Select,
  Autocomplete,
  FormControl,
  InputLabel,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { TableRows, ViewModule } from "@mui/icons-material";

const Filters = ({
  search,
  setSearch,
  locations,
  location,
  setLocation,
  industries,
  industry,
  setIndustry,
  sortBy,
  setSortBy,
  sortDir,
  setSortDir,
  view,
  setView
}) => {
  return (
    <Box
      sx={{
        position: "sticky", 
        top: 0, 
        zIndex: 1000, 
        backgroundColor: "background.paper",
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 2,
        mb: 2,
        px: 2,
        py: 1,
        boxShadow: 1,
      }}
    >
      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
        <TextField
          label="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{ width: { xs: "100%", sm: "auto", md: 180, lg: 240 } }}
        />

        <Autocomplete
          size="small"
          options={locations}
          value={location}
          onChange={(e, newValue) => setLocation(newValue || "All")}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Location"
              placeholder="Type or select..."
            />
          )}
          sx={{ width: { xs: "100%", sm: "auto", md: 170, lg: 220 } }}
        />

        <Autocomplete
          size="small"
          options={industries}
          value={industry}
          onChange={(e, newValue) => setIndustry(newValue || "All")}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Industry"
              placeholder="Type or select..."
            />
          )}
          sx={{ width: { xs: "100%", sm: "auto", md: 140, lg: 180 } }}
        />

        <FormControl
          size="small"
          sx={{ width: { xs: "100%", sm: "auto", lg: 160 } }}
        >
          <InputLabel>Sort</InputLabel>
          <Select
            value={sortBy}
            label="Sort"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="founded">Founded</MenuItem>
            <MenuItem value="employees">Employees</MenuItem>
          </Select>
        </FormControl>

        <FormControl
          size="small"
          sx={{ width: { xs: "100%", sm: "auto", lg: 100 } }}
        >
          <InputLabel>Direction</InputLabel>
          <Select
            value={sortDir}
            label="Direction"
            onChange={(e) => setSortDir(e.target.value)}
          >
            <MenuItem value="asc">Asc</MenuItem>
            <MenuItem value="desc">Desc</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <ToggleButtonGroup
        value={view}
        exclusive
        onChange={(e, val) => val && setView(val)}
        sx={{
          alignSelf: "center",
          height: "fit-content",
        }}
      >
        <ToggleButton value="table">
          <TableRows fontSize="small" />
        </ToggleButton>
        <ToggleButton value="cards">
          <ViewModule fontSize="small" />
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}

export default Filters;