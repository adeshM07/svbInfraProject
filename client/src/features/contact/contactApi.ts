import type { ContactData } from "./validation";
import { contactEndpoint } from "../../config/site";

// `no-cors` means the reply cannot be read: only network failures are detected.
// A server endpoint that returns a real status is planned for Phase 5.
export const submitContact = (data: ContactData) => {
  const body = new URLSearchParams({
    Email: data.email,
    Name: data.name,
    Phone: data.phone,
    Address: data.address,
    Message: data.message,
  });

  return fetch(contactEndpoint, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
};
