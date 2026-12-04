export const emptyContact = {
  name: "",
  email: "",
  phone: "",
  address: "",
  message: "",
};

export type ContactData = typeof emptyContact;

// Returns a message for the visitor, or null when the form can be sent.
export const validateContact = (data: ContactData): string | null => {
  if ((Object.keys(emptyContact) as (keyof ContactData)[]).some((field) => !data[field].trim())) {
    return "All fields are mandatory.";
  }
  if (data.phone.length !== 10) {
    return "Phone number must be exactly 10 digits.";
  }
  return null;
};

export const digitsOnly = (value: string) => value.replace(/[^0-9]/g, "");
