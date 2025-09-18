'use client'
import React, { useState, useEffect, FormEvent } from 'react';
import { Box, Button, TextField, Select, MenuItem, InputLabel, FormControl, Typography, Modal, FormHelperText } from '@mui/material';
import { Supplier, SupplierFormProps } from '@/types/index';
import axios from 'axios';
import { toast } from 'react-toastify';
import { supplierValidationSchema } from '@/validations/supplierValidation';

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

const ModalForm: React.FC<SupplierFormProps> = ({open, handleClose, supplier, resetState}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (supplier) {
      setName(supplier.name);
      setEmail(supplier.email);
      setCategory(supplier.category);
      setDescription(supplier.description || '');
    } else {
      resetForm();
    }
  }, [supplier]);

  const resetForm = () => {
    setName('');
    setEmail('');
    setCategory('');
    setDescription('');
  }

  const handleSubmit = async (evt: FormEvent) => {
    try {
      evt.preventDefault();
      
      setLoading(true);

      const supplierFormData: Supplier = { name, email, category, description };

      await supplierValidationSchema.validate(supplierFormData, {abortEarly: false});

      await axios({
        method: supplier ? 'PUT' : 'POST',
        url: `/api/suppliers${supplier ? `/${supplier.id}` : ''}`,
        data: supplierFormData
      });

      toast.success(`${name} has been ${supplier ? 'updated' : 'created'}`);

      setErrors([]);
      
      resetForm();
      resetState(true);
      setLoading(false);
    } catch (error: any) {
      setLoading(false);

      if (error.response) {
        toast.error(error.response.data.error);
      }
      setErrors(error.errors);
    }
  }

  const getFieldErrors = (field: string) =>
    errors.filter((error) => error.toLowerCase().includes(field.toLowerCase()));
  
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center">
          <Typography variant="h5" component="h5" fontWeight="bold" marginTop="5px">
            { supplier ? 'Edit Supplier' : 'Create Supplier' }
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={getFieldErrors('name').length > 0}
            helperText={getFieldErrors('name').join(', ')}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={getFieldErrors('email').length > 0}
            helperText={getFieldErrors('email').join(', ')}
          />
          <FormControl fullWidth margin="normal">
          <InputLabel id="category-label">Category</InputLabel>
            <Select
              labelId="category-label"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              label="Category"
              required
              error={getFieldErrors('category').length > 0}
            >
              <MenuItem value="Services">Services</MenuItem>
              <MenuItem value="Sub-contractors">Sub-contractors</MenuItem>
              <MenuItem value="Manufacturers">Manufacturers</MenuItem>
              <MenuItem value="Distributors">Distributors</MenuItem>
              <MenuItem value="Importers">Importers</MenuItem>
            </Select>
            {getFieldErrors('category').length > 0 && (
              <FormHelperText sx={{ color: '#D32F2F' }}>{getFieldErrors('category')}</FormHelperText>
            )}
            <TextField
              margin="normal"
              fullWidth
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              multiline
              rows={4}
            />
            <Button sx={{ background: '#60a561',  mt: 3, mb: 2 }} type="submit" fullWidth variant="contained">
              {loading ? 'Saving...' : 'Save Supplier'}
            </Button>
          </FormControl>
        </Box>
      </Box>
    </Modal>
  )
}

export default ModalForm;