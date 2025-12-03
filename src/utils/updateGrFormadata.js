export const grToFormData = (obj) => {
  const form = new FormData();

  for (const [key, value] of Object.entries(obj)) {
    if (value == null || value === undefined) continue;

    if (Array.isArray(value)) {
      value.forEach(val => {
        form.append(`${key}[]`, val);
      });
    } else {
      form.append(key, value);
    }
  }

  return form;
};
