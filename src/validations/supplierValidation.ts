import * as yup from 'yup';

export const supplierValidationSchema = yup.object({
    name: yup.string().required(),
    email: yup.string().email().required(),
    category: yup.string().oneOf(['Services', 'Sub-contractors', 'Manufacturers', 'Distributors', 'Importers']).required(),
    description: yup.string().optional(),
});