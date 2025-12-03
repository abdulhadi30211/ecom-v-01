import {
  List,
  Datagrid,
  TextField,
  NumberField,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  Create,
  Filter,
} from "react-admin";

const ProductFilter = (props) => (
  <Filter {...props}>
    <TextInput label="Search by title" source="title" alwaysOn />
    <TextInput label="Category" source="category" />
  </Filter>
);

export const ProductList = (props) => (
  <List filters={<ProductFilter />} {...props}>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="title" />
      <TextField source="category" />
      <NumberField source="price" options={{ style: "currency", currency: "USD" }} />
      <NumberField source="stock" />
    </Datagrid>
  </List>
);

export const ProductEdit = (props) => (
  <Edit {...props}>
    <SimpleForm>
      <TextInput disabled source="id" />
      <TextInput source="title" />
      <TextInput source="category" />
      <NumberInput source="price" />
      <NumberInput source="stock" />
      <TextInput source="description" multiline />
      <TextInput source="images" label="Images (JSON array)" />
    </SimpleForm>
  </Edit>
);

export const ProductCreate = (props) => (
  <Create {...props}>
    <SimpleForm>
      <TextInput source="title" />
      <TextInput source="category" />
      <NumberInput source="price" />
      <NumberInput source="stock" />
      <TextInput source="description" multiline />
      <TextInput source="images" label="Images (JSON array)" />
    </SimpleForm>
  </Create>
);
