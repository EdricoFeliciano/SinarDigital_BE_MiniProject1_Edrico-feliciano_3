export const generateId = () => Math.floor(Math.random() * 1000000);

export const formatDate = () => {
  return new Date().toLocaleString("id-ID");
};