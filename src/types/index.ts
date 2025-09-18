export interface Column {
  id: string,
  label: string,
  minWidth: number
}

export interface Supplier {
  id?: number;
  name: string;
  email: string;
  category: string;
  description?: string
}

export interface SupplierFormProps {
  resetState: (refetch: boolean) => void;
  supplier: Supplier | null;
  open: boolean;
  handleClose: () => void;
}

export interface SupplierListProps {
  refetchSuppliers: boolean;
  editSupplier: (supplier: Supplier) => void;
}