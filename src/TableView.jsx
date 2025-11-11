import { useContext } from "react";
import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  TablePagination,
} from "@mui/material";
import { AppData } from "./CompanyList";

const TableView = () => {
  const { companies, page, pageCount, pageSize, setPage, setPageSize } =
    useContext(AppData);

  const columns = [
    { id: "name", label: "Name", minWidth: 170 },
    { id: "industry", label: "Industry", minWidth: 150 },
    { id: "location", label: "Location", minWidth: 150 },
    {
      id: "employees",
      label: "Employees",
      minWidth: 100,
      align: "right",
      format: (value) => value?.toLocaleString("en-US"),
    },
    { id: "founded", label: "Founded", minWidth: 100, align: "right" },
  ];

  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer sx={{ maxHeight: 450, minHeight: 300 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {companies?.length > 0 ? (
              companies.map((c) => (
                <TableRow hover tabIndex={-1} key={c.id}>
                  {columns.map((column) => {
                    const value = c[column.id];
                    return (
                      <TableCell key={column.id} align={column.align}>
                        {column.id === "name" ? (
                          <a
                            href={c.website}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              color: "#1976d2",
                              textDecoration: "none",
                              fontWeight: 500,
                            }}
                          >
                            {value}
                          </a>
                        ) : column.format && typeof value === "number" ? (
                          column.format(value)
                        ) : (
                          value || "-"
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  No companies match the current filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {companies.length > 0 && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 20, 50]}
          component="div"
          count={pageCount * pageSize}
          rowsPerPage={pageSize}
          page={page - 1}
          onPageChange={(e, newPage) => setPage(newPage + 1)}
          onRowsPerPageChange={(e) => setPageSize(Number(e.target.value))}
          labelRowsPerPage="Per page"
        />
      )}
    </Paper>
  );
};

export default TableView;
