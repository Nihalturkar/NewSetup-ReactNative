export default (obj) => {
  const form = new FormData();

  for (const [key, value] of Object.entries(obj)) {
    if (value == null || value == undefined) {
      continue;
    }

    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        form.append(`${key}[${index}]`, item);
      });
    } else if (typeof value === "object" && !value.uri) {
      form.append(key, JSON.stringify(value));
    } else {
      form.append(key, value);
    }
  }

  return form;
};
