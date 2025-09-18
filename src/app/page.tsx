'use client'
import 'react-toastify/dist/ReactToastify.min.css';
import Heading from "@/components/Heading"
import SupplierTable from "@/components/Table";
import { Button, Container } from "@mui/material";
import { ToastContainer } from 'react-toastify';
import ModalForm from '@/components/ModalForm';
import React, { useState } from 'react';
import { Supplier } from '@/types';
import Header from '@/components/Header';

const Home: React.FC = () => {
  const [openModal, setOpenModal] = useState(false);
  const [refetchSuppliers, setRefetchSuppliers] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  
  const resetState = (refetch: boolean) => {
    if (refetch) {
      setRefetchSuppliers(prevState => !prevState);
    }

    setOpenModal(false);
    setEditingSupplier(null);
  }

  const editSupplier = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setOpenModal(true);
  }

  return (
    <main>
      <Header />
      <Container maxWidth="md">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '28px 0 16px 0' }}>
          <Heading />
          <Button style={{ background: '#60a561' }} variant="contained" onClick={() => setOpenModal(true)}>Create a Supplier</Button>
        </div>
        <ModalForm
          open={openModal}
          handleClose={() => resetState(false)}
          resetState={resetState}
          supplier={editingSupplier}
        />
        <SupplierTable editSupplier={editSupplier} refetchSuppliers={refetchSuppliers} />
        <ToastContainer />
      </Container>
    </main>
  );
}

export default Home;
