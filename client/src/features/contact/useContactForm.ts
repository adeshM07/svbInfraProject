import { useState, type ChangeEvent, type FormEvent } from "react";
import { digitsOnly, emptyContact, findProblem, type ContactField } from "../../../shared/contact";
import { submitContact } from "./contactApi";

export type FormStatus =
  | { state: "idle" | "submitting" | "success" }
  | { state: "invalid"; field: ContactField; message: string }
  | { state: "failed" };

const useContactForm = () => {
  const [formData, setFormData] = useState(emptyContact);
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    if (status.state !== "submitting") setStatus({ state: "idle" });

    if (name === "phone") {
      const numeric = digitsOnly(value);
      if (numeric.length <= 10) setFormData((data) => ({ ...data, phone: numeric }));
      return;
    }

    setFormData((data) => ({ ...data, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const problem = findProblem(formData);
    if (problem) {
      setStatus({ state: "invalid", ...problem });
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const result = await submitContact({ ...formData, website_url_hp: trap });
      if (result.ok) {
        setFormData(emptyContact);
        setStatus({ state: "success" });
      } else {
        setStatus(result.problem ? { state: "invalid", ...result.problem } : { state: "failed" });
      }
    } catch {
      // offline or timed out: the typed text stays in the form
      setStatus({ state: "failed" });
    }
  };

  return { formData, status, trap, setTrap, handleChange, handleSubmit };
};

export default useContactForm;
