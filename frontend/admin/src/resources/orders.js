import {
  List,
  Datagrid,
  TextField,
  NumberField,
  Edit,
  SimpleForm,
  SelectInput,
  Create,
  Filter,
} from "react-admin";

const statusChoices = [
  { id: "pending", name: "Pending" },
  { id: "paid", name: "Paid" },
  { id: "shipped", name: "Shipped" },
  { id: "completed", name: "Completed" },
  { id: "canceled", name: "Canceled" },
];

const OrderFilter = (props) => (
  <Filter {...props}>
    <TextField label="User ID" source="user_id" />
  </Filter>
);

export const OrderList = (props) => (
  <List filters={<OrderFilter />} {...props}>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="user_id" />
      <NumberField source="total_price" options={{ style: "currency", currency: "USD" }} />
      <TextField source="status" />
      <TextField source="created_at" />
    </Datagrid>
  </List>
);

export const OrderEdit = (props) => (
  <Edit {...props}>
    <SimpleForm>
      <TextField disabled source="id" />
      <TextField disabled source="user_id" />
      <NumberField disabled source="total_price" options={{ style: "currency", currency: "USD" }} />
      <SelectInput source="status" choices={statusChoices} />
    </SimpleForm>
  </Edit>
);
