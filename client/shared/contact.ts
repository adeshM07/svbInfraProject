// Rules for the contact form, used by the browser and by the server.
export const emptyContact = {
  name: "",
  email: "",
  phone: "",
  address: "",
  message: "",
};

export type ContactData = typeof emptyContact;
export type ContactField = keyof ContactData;

export const maxLength: Record<ContactField, number> = {
  name: 100,
  email: 254,
  phone: 10,
  address: 300,
  message: 2000,
};

export type ContactProblem = { field: ContactField; message: string };

export const digitsOnly = (value: string) => value.replace(/[^0-9]/g, "");

export const findProblem = (data: ContactData): ContactProblem | null => {
  const fields = Object.keys(emptyContact) as ContactField[];

  const missing = fields.find((field) => !data[field].trim());
  if (missing) return { field: missing, message: "All fields are mandatory." };

  const long = fields.find((field) => data[field].length > maxLength[field]);
  if (long) return { field: long, message: `The ${long} is too long.` };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    return { field: "email", message: "Please enter a valid email address." };
  }
  // Indian mobile numbers have 10 digits and start with 6, 7, 8 or 9
  if (!/^[6-9][0-9]{9}$/.test(data.phone)) {
    return { field: "phone", message: "Please enter a valid 10 digit mobile number." };
  }
  return null;
};
