'use client'
import React, { useState, useEffect } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Column, SupplierListProps, Supplier } from '@/types';
import { Delete } from '@mui/icons-material';

const columns: Column[] = [
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'category', label: 'Category', minWidth: 100 },
  { id: 'delete', label: 'Delete', minWidth: 100 },
];

const SupplierTable: React.FC<SupplierListProps> = ({ refetchSuppliers, editSupplier }) => {
  const [suppliers, setSuppliers] = useState([]);
  const [page, setPage] = React.useState(0);
  const [pageSize, setPageSize] = React.useState(10);
  const [total, setTotal] = React.useState(0);

  const fetchSuppliers = async (page: number, pageSize: number) => {
    const { data } = await axios(`/api/suppliers?page=${page}&pageSize=${pageSize}`);

    setSuppliers(data.data);
    setPage(data.page);
    setPageSize(data.pageSize);
    setTotal(data.total);
  }

  useEffect(() => {
    fetchSuppliers(page, pageSize);
  }, [page, pageSize, refetchSuppliers]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPageSize(+event.target.value);
    setPage(0);
  }

  const handleDelete = async (id: number, name: string) => {
    await axios.delete(`/api/suppliers/${id}`);
    toast.success(`${name} has been deleted`)
    fetchSuppliers(page, pageSize);
  }

  return (
    <>
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 510 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column: Column) => (
                  <TableCell
                    key={column.id}
                    sx={{ minWidth: column.minWidth }}
                  >
                    <b>{column.label}</b>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody >
              {suppliers?.map((supplier: Supplier, index: number) => {
                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={supplier.id}>
                    <TableCell>
                      <Link sx={{ cursor: 'pointer', color: '#60a561' }} onClick={() => editSupplier(supplier)}>{supplier.name}</Link>
                    </TableCell>
                    <TableCell>
                      {supplier.category}
                    </TableCell>
                    <TableCell>
                      <Delete sx={{ color: '#60a561', cursor: 'pointer' }} onClick={() => handleDelete(supplier.id!, supplier.name)} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[10, 25, 50]}
          component="div"
          count={total}
          rowsPerPage={pageSize}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
      {suppliers.length === 0 && (<Typography sx={{ marginTop: '15px' }} textAlign="center">You haven’t created any suppliers yet</Typography>)}
    </>
  )
}

export default SupplierTable;