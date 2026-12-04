import { useState, type ChangeEvent, type FormEvent } from "react";
import { submitContact } from "./contactApi";
import { digitsOnly, emptyContact, validateContact } from "./validation";

const useContactForm = () => {
  const [formData, setFormData] = useState(emptyContact);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;

    if (name === "phone") {
      const numeric = digitsOnly(value);
      if (numeric.length <= 10) setFormData((data) => ({ ...data, phone: numeric }));
      return;
    }

    setFormData((data) => ({ ...data, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const problem = validateContact(formData);
    if (problem) {
      alert(problem);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContact(formData);
      alert("Thank you! We’ll notify you soon.");
      setFormData(emptyContact);
    } catch (error) {
      alert("Something went wrong. Try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { formData, isSubmitting, handleChange, handleSubmit };
};

export default useContactForm;
