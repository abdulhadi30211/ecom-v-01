import * as React from "react";
import { Admin, Resource } from "react-admin";
import authProvider from "./authProvider";
import dataProvider from "./dataProvider";
import { UserList, UserEdit, UserCreate } from "./resources/users";
import { ProductList, ProductEdit, ProductCreate } from "./resources/products";
import { OrderList, OrderEdit } from "./resources/orders";

export default function App() {
  return (
    <Admin authProvider={authProvider} dataProvider={dataProvider}>
      <Resource name="users" list={UserList} edit={UserEdit} create={UserCreate} />
      <Resource name="products" list={ProductList} edit={ProductEdit} create={ProductCreate} />
      <Resource name="orders" list={OrderList} edit={OrderEdit} />
    </Admin>
  );
}
