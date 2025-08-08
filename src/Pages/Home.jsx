import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  useTheme,
} from "@mui/material";

const MatrixCalculator = () => {
  const theme = useTheme(); 
  const isDarkMode = theme.palette.mode === "dark";

  const [rows, setRows] = useState(2);
  const [cols, setCols] = useState(2);
  const [matrixA, setMatrixA] = useState(createEmptyMatrix(2, 2));
  const [matrixB, setMatrixB] = useState(createEmptyMatrix(2, 2));
  const [result, setResult] = useState([]);
  const [operation, setOperation] = useState("add");

  function createEmptyMatrix(rows, cols) {
    return Array.from({ length: rows }, () => Array(cols).fill(0));
  }

  const handleMatrixChange = (setter, matrix, row, col, value) => {
    const newMatrix = matrix.map((r, i) =>
      r.map((val, j) => (i === row && j === col ? Number(value) : val))
    );
    setter(newMatrix);
  };

  const handleDimensionChange = (setter, value, isRow) => {
    const num = Math.max(1, parseInt(value || "1", 10));
    setter(num);
    const update = isRow ? [num, cols] : [rows, num];
    setMatrixA(createEmptyMatrix(...update));
    setMatrixB(createEmptyMatrix(...update));
    setResult([]);
  };

  const calculate = () => {
    let res = [];
    if (operation === "add") {
      res = matrixA.map((row, i) => row.map((val, j) => val + matrixB[i][j]));
    } else if (operation === "subtract") {
      res = matrixA.map((row, i) => row.map((val, j) => val - matrixB[i][j]));
    } else if (operation === "multiply") {
      if (cols !== matrixB.length) {
        alert("Matrix A columns must match Matrix B rows for multiplication.");
        return;
      }
      res = matrixA.map((_, i) =>
        matrixB[0].map((_, j) =>
          matrixA[i].reduce(
            (sum, _, k) => sum + matrixA[i][k] * matrixB[k][j],
            0
          )
        )
      );
    }
    setResult(res);
  };

  const renderMatrix = (matrix, setter, editable = true) => (
    <TableContainer
      sx={{
        borderRadius: 2,
        overflow: "hidden",
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Table sx={{ borderCollapse: "collapse" }}>
        <TableBody>
          {matrix.map((row, i) => (
            <TableRow key={i}>
              {row.map((val, j) => (
                <TableCell
                  key={j}
                  sx={{
                    border: `1px solid ${theme.palette.divider}`,
                    padding: 0,
                    width: 50,
                    height: 50,
                    backgroundColor: theme.palette.background.default,
                  }}
                >
                  <TextField
                    type="number"
                    value={val}
                    onChange={(e) =>
                      editable &&
                      handleMatrixChange(setter, matrix, i, j, e.target.value)
                    }
                    fullWidth
                    inputProps={{
                      readOnly: !editable,
                      style: {
                        textAlign: "center",
                        padding: 0,
                        height: "50px",
                        color: theme.palette.text.primary,
                      },
                    }}
                    sx={{
                      "& .MuiInputBase-root": {
                        borderRadius: 0,
                        backgroundColor: theme.palette.background.default,
                      },
                      "& input": {
                        p: 0,
                        height: "50px",
                      },
                    }}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Box
      sx={{
        background: isDarkMode
          ? "linear-gradient(to right, #0f2027, #203a43, #2c5364)"
          : "linear-gradient(to right, #fc4a1a, #f7b733)",
        minHeight: "100vh",
        py: 6,
        marginBottom:'-10px'
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={6}
          sx={{
            backgroundColor: theme.palette.background.paper,
            p: 4,
            borderRadius: 3,
            color: theme.palette.text.primary,
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
            Matrix Calculator
          </Typography>

          <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Rows"
                type="number"
                value={rows}
                onChange={(e) =>
                  handleDimensionChange(setRows, e.target.value, true)
                }
                InputLabelProps={{ shrink: true }}
                sx={{
                  "& .MuiInputBase-root": {
                    color: theme.palette.text.primary,
                  },
                  "& label": {
                    color: theme.palette.text.primary,
                  },
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Columns"
                type="number"
                value={cols}
                onChange={(e) =>
                  handleDimensionChange(setCols, e.target.value, false)
                }
                InputLabelProps={{ shrink: true }}
                sx={{
                  "& .MuiInputBase-root": {
                    color: theme.palette.text.primary,
                  },
                  "& label": {
                    color: theme.palette.text.primary,
                  },
                }}
              />
            </Grid>
          </Grid>

          <Grid
            container
            spacing={3}
            justifyContent="space-between"
            alignItems="center"
          >
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle1" gutterBottom>
                Matrix A
              </Typography>
              {renderMatrix(matrixA, setMatrixA)}
            </Grid>

            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle1" gutterBottom>
                Matrix B
              </Typography>
              {renderMatrix(matrixB, setMatrixB)}
            </Grid>

            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle1" gutterBottom>
                Result
              </Typography>
              {result.length > 0 && renderMatrix(result, null, false)}
            </Grid>
          </Grid>

          <Grid container spacing={2} alignItems="center" sx={{ mt: 3 }}>
            <Grid item xs={6} sm={3}>
              <TextField
                select
                fullWidth
                label="Operation"
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{
                  "& .MuiInputBase-root": {
                    color: theme.palette.text.primary,
                  },
                  "& label": {
                    color: theme.palette.text.primary,
                  },
                }}
              >
                <MenuItem value="add">Add</MenuItem>
                <MenuItem value="subtract">Subtract</MenuItem>
                <MenuItem value="multiply">Multiply</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Button
                fullWidth
                variant="contained"
                sx={{ backgroundColor: "#f97316", height: "56px" }}
                onClick={calculate}
              >
                CALCULATE
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default MatrixCalculator;
