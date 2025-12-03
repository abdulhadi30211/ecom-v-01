import simpleRestProvider from "ra-data-simple-rest";

const baseURL = process.env.REACT_APP_API_URL;

const dataProvider = simpleRestProvider(baseURL, {
  headers: {
    "Content-Type": "application/json",
  },
});

const authHeaders = () => {
  const token = localStorage.getItem(process.env.REACT_APP_JWT_STORAGE_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const customDataProvider = {
  ...dataProvider,
  getList: (resource, params) =>
    dataProvider.getList(resource, params, { headers: authHeaders() }),
  getOne: (resource, params) =>
    dataProvider.getOne(resource, params, { headers: authHeaders() }),
  getMany: (resource, params) =>
    dataProvider.getMany(resource, params, { headers: authHeaders() }),
  getManyReference: (resource, params) =>
    dataProvider.getManyReference(resource, params, { headers: authHeaders() }),
  update: (resource, params) =>
    dataProvider.update(resource, params, { headers: authHeaders() }),
  updateMany: (resource, params) =>
    dataProvider.updateMany(resource, params, { headers: authHeaders() }),
  create: (resource, params) =>
    dataProvider.create(resource, params, { headers: authHeaders() }),
  delete: (resource, params) =>
    dataProvider.delete(resource, params, { headers: authHeaders() }),
  deleteMany: (resource, params) =>
    dataProvider.deleteMany(resource, params, { headers: authHeaders() }),
};

export default customDataProvider;
